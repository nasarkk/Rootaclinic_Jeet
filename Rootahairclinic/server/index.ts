import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";
import { createServer } from "http";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { pool } from "./db";
import { requestLogger, log, structuredLog } from "./logger";
import { seedAdminUser, startTokenCleanupJob } from "./auth";

const app = express();
const httpServer = createServer(app);

app.set("trust proxy", 1);

declare module "http" {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests, please try again later." },
});

app.use("/api/", apiLimiter);

app.use(
  express.json({
    limit: "1mb",
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  }),
);

app.use(express.urlencoded({ extended: false, limit: "1mb" }));

app.use(requestLogger);

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "ok", timestamp: Date.now() });
  } catch {
    res.status(503).json({ status: "error", message: "Database unavailable" });
  }
});

(async () => {
  try {
    await pool.query("SELECT 1");
    log("Database connection established");
  } catch (err) {
    structuredLog("error", "Failed to connect to database", "startup");
    process.exit(1);
  }

  await seedAdminUser();
  startTokenCleanupJob();

  await registerRoutes(httpServer, app);

  app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    const requestId = (_req as any).requestId;

    structuredLog("error", `Unhandled error: ${message}`, "error-handler", {
      requestId,
      statusCode: status,
      stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    });

    if (res.headersSent) {
      return next(err);
    }

    return res.status(status).json({
      error: message,
      requestId,
    });
  });

  if (process.env.NODE_ENV === "production") {
    serveStatic(app);
  } else {
    const { setupVite } = await import("./vite");
    await setupVite(httpServer, app);
  }

  const port = parseInt(process.env.PORT || "5000", 10);
  httpServer.listen(
    {
      port,
      host: "0.0.0.0",
      reusePort: true,
    },
    () => {
      log(`serving on port ${port}`);
    },
  );

  const shutdown = async (signal: string) => {
    log(`${signal} received, shutting down gracefully`);
    httpServer.close(() => {
      pool.end().then(() => {
        log("Database pool closed");
        process.exit(0);
      });
    });
    setTimeout(() => {
      structuredLog("error", "Forced shutdown after timeout", "shutdown");
      process.exit(1);
    }, 10000);
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
})();

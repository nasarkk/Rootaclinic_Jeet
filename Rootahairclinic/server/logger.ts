import { v4 as uuidv4 } from "uuid";
import type { Request, Response, NextFunction } from "express";

export type LogLevel = "debug" | "info" | "warn" | "error";

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  requestId?: string;
  method?: string;
  path?: string;
  statusCode?: number;
  duration?: number;
  message: string;
  source: string;
}

const PII_PATTERNS = [
  /\"password\"\s*:\s*\"[^\"]*\"/gi,
  /\"email\"\s*:\s*\"[^\"]*\"/gi,
  /\"phone\"\s*:\s*\"[^\"]*\"/gi,
  /\"medicalHistory\"\s*:\s*\"[^\"]*\"/gi,
  /\"diagnosis\"\s*:\s*\"[^\"]*\"/gi,
  /\"prescription\"\s*:\s*\"[^\"]*\"/gi,
  /\"address\"\s*:\s*\"[^\"]*\"/gi,
];

function sanitize(text: string): string {
  let result = text;
  for (const pattern of PII_PATTERNS) {
    result = result.replace(pattern, (match) => {
      const key = match.split(":")[0];
      return `${key}: "[REDACTED]"`;
    });
  }
  return result;
}

export function structuredLog(level: LogLevel, message: string, source = "app", meta?: Record<string, any>): void {
  const entry: LogEntry = {
    timestamp: new Date().toISOString(),
    level,
    message: sanitize(message),
    source,
  };

  if (meta) {
    Object.assign(entry, meta);
  }

  const output = JSON.stringify(entry);

  switch (level) {
    case "error":
      console.error(output);
      break;
    case "warn":
      console.warn(output);
      break;
    default:
      console.log(output);
  }
}

export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const requestId = uuidv4();
  const start = Date.now();

  (req as any).requestId = requestId;
  res.setHeader("X-Request-Id", requestId);

  res.on("finish", () => {
    const duration = Date.now() - start;
    const path = req.path;

    if (path.startsWith("/api")) {
      structuredLog("info", `${req.method} ${path}`, "http", {
        requestId,
        method: req.method,
        path,
        statusCode: res.statusCode,
        duration,
      });
    }
  });

  next();
}

export function log(message: string, source = "express"): void {
  structuredLog("info", message, source);
}

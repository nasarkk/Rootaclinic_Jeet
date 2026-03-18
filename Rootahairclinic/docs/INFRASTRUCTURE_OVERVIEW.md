# Infrastructure Overview

## Rate Limiting

| Endpoint | Limit | Window |
|----------|-------|--------|
| All `/api/` routes | 100 requests | 15 minutes |
| `POST /api/admin/login` | 10 requests | 15 minutes |
| `POST /api/leads` | 5 requests | 15 minutes |
| `POST /api/contact` | 5 requests | 15 minutes |
| `POST /api/analyze-photo` | 10 requests | 15 minutes |

Rate limit responses include standard headers (`RateLimit-*`) and return HTTP 429 with a JSON error message.

## Security Headers

Implemented via **Helmet** middleware:
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: enabled
- Strict-Transport-Security (HSTS)
- CSP: disabled (for inline styles from UI library)
- Cross-Origin-Embedder-Policy: disabled (for image loading)

## CORS Configuration

```typescript
cors({
  origin: true,          // Allow all origins
  credentials: true,     // Allow cookies/auth headers
})
```

## Request Processing

- **Body size limit**: 1MB for JSON and URL-encoded
- **Raw body preservation**: For Stripe webhook signature verification
- **Request ID**: UUID assigned to every request via `X-Request-Id` header
- **Duration tracking**: Request processing time logged in milliseconds

## Structured Logging

### Log Format
```json
{
  "timestamp": "2026-03-05T10:30:00.000Z",
  "level": "info",
  "message": "POST /api/leads",
  "source": "http",
  "requestId": "uuid-here",
  "method": "POST",
  "path": "/api/leads",
  "statusCode": 201,
  "duration": 45
}
```

### PII Sanitization
The logger automatically redacts sensitive fields in log output:
- password
- email
- phone
- medicalHistory
- diagnosis
- prescription
- address

### Log Levels
- `debug`: Development details
- `info`: Normal operations (HTTP requests, seed operations)
- `warn`: Non-critical issues (missing config)
- `error`: Failures requiring attention

## Database Connection Pool

```typescript
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,                          // Maximum connections
  idleTimeoutMillis: 30000,         // Idle connection timeout (30s)
  connectionTimeoutMillis: 5000,    // Connection timeout (5s)
});
```

## Health Check Endpoint

```
GET /health
→ 200 { status: "ok", timestamp: 1709654400000 }
→ 503 { status: "error", message: "Database unavailable" }
```

## Graceful Shutdown

On `SIGTERM` or `SIGINT`:
1. HTTP server stops accepting new connections
2. Existing connections complete
3. Database pool is drained and closed
4. Process exits cleanly
5. Forced shutdown after 10-second timeout

## Background Jobs

### Token Cleanup (Hourly)
- Removes expired revoked tokens from the database
- Removes expired OTP codes
- Runs automatically on startup and every 60 minutes

### Database Seeding (Startup)
- Seeds default tenant and admin user
- Seeds testimonials, articles, FAQs if empty
- Seeds treatment plans and branches if empty
- Seeds SaaS billing plans if empty
- Seeds sample data (25 leads with full workflow) if empty

## Build System

### Development
```bash
npm run dev    # tsx server/index.ts (Node.js + TypeScript)
               # Vite dev server for frontend HMR
```

### Production Build
```bash
npm run build  # Runs script/build.ts
```

Build process:
1. Clean `dist/` directory
2. Vite builds React frontend → `dist/public/`
3. esbuild bundles server → `dist/index.cjs` (CommonJS, minified)
4. Server dependencies are bundled (not externalized) for faster cold starts

### Production Start
```bash
npm start      # NODE_ENV=production node dist/index.cjs
               # Static files served from dist/public/
```

## Email Delivery (SendGrid)

- Configured via `SENDGRID_API_KEY` environment variable
- Gracefully disabled when not configured (logs simulated sends)
- Templates: assessment confirmation, appointment scheduled, review completed, treatment shipped, new lead alert

## SMS Delivery (Twilio)

- Configured via `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER`
- Gracefully disabled when not configured
- Used for OTP delivery and notifications

## AI Integration (OpenAI)

- Configured via `AI_INTEGRATIONS_OPENAI_API_KEY` and `AI_INTEGRATIONS_OPENAI_BASE_URL`
- Model: GPT-4o-mini for photo analysis
- Graceful fallback with manual assessment recommendation when unavailable

## Payment Processing (Stripe)

- Configured via `STRIPE_SECRET_KEY`
- Checkout session creation for plan upgrades
- Webhook endpoint for subscription lifecycle events
- Returns 503 when not configured

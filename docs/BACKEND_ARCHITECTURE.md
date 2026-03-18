# Backend Architecture

## Overview

The backend is a monolithic Express 5 application written in TypeScript, running on Node.js. It serves both as an API server and, in production, as a static file server for the React frontend.

## Core Components

### 1. Authentication System (`server/auth.ts`)

- **JWT-based authentication** with access tokens (24h) and refresh tokens (7d)
- **Password hashing** using bcrypt with 12 salt rounds
- **Login lockout** after 5 failed attempts (15-minute lockout, stored in DB)
- **Token revocation** stored in PostgreSQL with automatic cleanup (hourly)
- **OTP system** for patient authentication (6-digit codes, 5-minute expiry, max 3 attempts)
- **Role-based middleware**: `requireAuth`, `requireAdminAuth`, `requireRole(...roles)`, `requirePatientAuth`
- **Admin seeding**: Creates default tenant and admin user from `ADMIN_PASSWORD` environment variable on startup

### 2. Lead Management Engine

- Patient intake via assessment forms with comprehensive health data
- Hair health scoring (0-100 scale)
- Lead status lifecycle: `new` → `contacted` → `scheduled` → `completed` / `cancelled`
- Soft delete support (preserves data with `deletedAt` timestamp)
- Duplicate detection via unique phone number per tenant
- Bulk status updates (up to 100 leads at once)
- CSV export with date/status/branch filtering

### 3. Appointment System

- Three types: `home_visit`, `clinic_visit`, `video_call`
- Status flow: `scheduled` → `confirmed` → `in_progress` → `completed` / `cancelled`
- Technician assignment
- Branch-level filtering
- Auto-notification on scheduling and completion

### 4. Doctor Review System

- Linked to leads via `leadId`
- Review status: `pending` → `in_review` → `completed`
- Stores diagnosis, prescription, and treatment plan references
- Treatment plan linkage via `treatmentPlanId`
- Restricted to clinical roles (super_admin, admin, doctor)

### 5. Parcel/Delivery System

- Tracks treatment kit shipments
- Delivery status: `processing` → `packed` → `shipped` → `in_transit` → `delivered` / `returned`
- Courier name and tracking number storage
- Auto-notification when treatment is shipped

### 6. Notification Engine

- Types: `email`, `sms`, `whatsapp`, `push`
- Template-based notifications with auto-generation on key events
- Status tracking: `queued` → `sent` → `delivered` / `failed`
- Read tracking with `readAt` timestamp
- Automatic notifications triggered by: lead creation, appointment scheduling, appointment completion, treatment shipping, follow-up scheduling

### 7. Follow-Up Scheduler

- Types: `check_in`, `treatment_review`, `feedback`, `payment_reminder`
- Status: `pending` → `completed` / `missed` / `rescheduled`
- Scheduled date tracking with overdue detection
- Patient-initiated callback requests via patient portal

### 8. Content Management

- **Articles**: Blog/knowledge base with slugs, categories, read times, featured flags
- **FAQs**: Categorized Q&A with sort ordering (pricing, at_home, how_it_works, transplant)
- **Testimonials**: Patient reviews with ratings, video URLs, featured flags
- **Products**: Hair care product catalog with pricing, categories, stock status
- **Treatment Plans**: Tiered plans (Basic Care, Advanced Restoration, Premium Complete, Custom)

### 9. AI Photo Analysis

- OpenAI GPT-4o-mini integration for scalp/hair photo analysis
- Accepts base64-encoded images (max 10MB)
- Returns structured JSON: hair density, thinning areas, scalp condition, observations
- Graceful fallback when AI service is unavailable
- Rate limited: 10 requests per 15 minutes

### 10. Billing & Subscriptions

- Stripe integration for SaaS billing
- Checkout session creation for plan upgrades
- Webhook handling for subscription events
- Plan management: Starter, Growth, Enterprise tiers

### 11. Audit Logging

- Tracks all admin operations with full context
- Stores: user, action, table, record ID, old/new values, IP address, request ID
- Filterable by action, table, username, date range
- Sensitive fields (password, medical history) automatically redacted

### 12. Multi-Tenant System

- Tenant isolation across all data tables
- Branch management within tenants
- Automatic tenant ID injection from JWT token
- Tenant backfill on startup for orphaned records

## Request Lifecycle

```
1. HTTP Request arrives
2. Helmet applies security headers
3. CORS validates origin
4. Rate limiter checks request count
5. JSON body parser (1MB limit)
6. Request logger assigns UUID, starts timer
7. Route matched → Auth middleware verifies JWT
8. Role middleware checks permissions
9. Input validation via Zod schemas
10. HTML sanitization on text fields
11. Storage layer executes DB query via Drizzle ORM
12. Audit log created for admin operations
13. Auto-notifications triggered if applicable
14. Response sent with X-Request-Id header
15. Request logger records duration and status
```

## Middleware Stack

| Order | Middleware | Purpose |
|-------|-----------|---------|
| 1 | `helmet` | Security headers (CSP disabled for inline scripts) |
| 2 | `cors` | Cross-origin requests (credentials enabled) |
| 3 | `apiLimiter` | 100 requests per 15 min on `/api/` |
| 4 | `express.json` | Body parsing with raw body preservation |
| 5 | `express.urlencoded` | Form data parsing |
| 6 | `requestLogger` | Structured JSON logging with PII redaction |
| 7 | Route-specific limiters | Login (10/15min), Lead creation (5/15min), Contact (5/15min) |

## Controllers & Route Groups

| Route Prefix | Auth Required | Roles | Description |
|-------------|---------------|-------|-------------|
| `POST /api/leads` | No | Public | Patient assessment submission |
| `GET /api/testimonials` | No | Public | Patient testimonials |
| `GET /api/articles` | No | Public | Knowledge base articles |
| `GET /api/faqs` | No | Public | Frequently asked questions |
| `GET /api/products` | No | Public | Product catalog |
| `POST /api/contact` | No | Public | Contact form submission |
| `GET /api/treatment-plans` | No | Public | Treatment plan listing |
| `POST /api/analyze-photo` | Yes | Any | AI photo analysis |
| `POST /api/admin/login` | No | Public | Admin authentication |
| `POST /api/admin/refresh` | No | Public | Token refresh |
| `/api/admin/*` | Yes | Admin/Operational | Admin dashboard operations |
| `/api/patient/*` | Yes | Patient | Patient self-service portal |
| `/api/billing/*` | Yes | Super Admin | Subscription management |

## Database Models (23 Tables)

See `DATABASE_SCHEMA.md` for complete table documentation.

## Error Handling

- Global error handler catches unhandled exceptions
- Structured error responses with request ID for tracing
- Stack traces only in development mode
- Graceful shutdown on SIGTERM/SIGINT with 10-second timeout
- Database pool cleanup on shutdown

# Developer Onboarding Guide

## Project Overview

Roota Hair Clinic is a full-stack healthcare SaaS platform for hair loss diagnosis and treatment management. It combines a React frontend with an Express backend, both written in TypeScript, using PostgreSQL for data storage.

## Project Structure

```
Rootahairclinic/
├── client/                    # React frontend
│   └── src/
│       ├── App.tsx            # Root with routing (wouter)
│       ├── components/        # Shared + UI components
│       │   └── ui/            # shadcn/ui primitives
│       ├── pages/             # 22 lazy-loaded page components
│       ├── lib/               # queryClient, tracking, utils, hairScore
│       └── hooks/             # Custom React hooks
├── server/                    # Express backend
│   ├── index.ts               # Entry point, middleware stack
│   ├── routes.ts              # All API routes (~1600 lines)
│   ├── auth.ts                # JWT, OTP, password hashing
│   ├── storage.ts             # Database operations (IStorage)
│   ├── db.ts                  # PostgreSQL pool setup
│   ├── email.ts               # SendGrid email templates
│   ├── sms.ts                 # Twilio SMS
│   ├── logger.ts              # Structured logging
│   ├── static.ts              # Production file serving
│   ├── seed-sample-data.ts    # Demo data generator
│   └── vite.ts                # Dev HMR proxy
├── shared/
│   ├── schema.ts              # Drizzle ORM schema (18 tables)
│   └── models/chat.ts         # Chat schema
├── script/build.ts            # Production build script
├── drizzle.config.ts          # DB migration config
├── vite.config.ts             # Frontend build config
├── tailwind.config.ts         # CSS config
├── tsconfig.json              # TypeScript config
└── package.json               # Dependencies
```

## How to Run Locally

### Prerequisites
- Node.js 20+
- PostgreSQL database
- Environment variables configured

### Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set environment variables** (see section below)

3. **Push database schema**
   ```bash
   npm run db:push
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:5000
   - Admin panel: http://localhost:5000/admin
   - API: http://localhost:5000/api/*

## Environment Variables

### Required
| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret key for JWT token signing |
| `ADMIN_PASSWORD` | Default admin account password |

### Optional
| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 5000) |
| `JWT_EXPIRY` | Access token expiry (default: 24h) |
| `JWT_REFRESH_EXPIRY` | Refresh token expiry (default: 7d) |
| `SENDGRID_API_KEY` | SendGrid API key for email delivery |
| `EMAIL_FROM` | Sender email (default: noreply@rootahairclinic.com) |
| `TWILIO_ACCOUNT_SID` | Twilio account SID for SMS |
| `TWILIO_AUTH_TOKEN` | Twilio auth token |
| `TWILIO_PHONE_NUMBER` | Twilio phone number |
| `AI_INTEGRATIONS_OPENAI_API_KEY` | OpenAI API key for photo analysis |
| `AI_INTEGRATIONS_OPENAI_BASE_URL` | OpenAI API base URL |
| `STRIPE_SECRET_KEY` | Stripe secret key for billing |

## Database Setup

The database uses Drizzle ORM with PostgreSQL. Schema is defined in `shared/schema.ts`.

### Push schema to database
```bash
npm run db:push
```

### Auto-seeding
On startup, the server automatically:
1. Creates a default tenant ("Roota Hair Clinic")
2. Creates an admin user from `ADMIN_PASSWORD`
3. Seeds testimonials, FAQs, articles (if tables are empty)
4. Seeds treatment plans, branches, products (if empty)
5. Seeds 25 sample leads with full workflow data (if empty)
6. Seeds staff user accounts (if empty)

### Sample Staff Accounts
| Username | Password | Role |
|----------|----------|------|
| admin | (from ADMIN_PASSWORD) | super_admin |
| dr.ritesh | Doctor@123 | doctor |
| dr.priyanka | Doctor@123 | doctor |
| sales.ravi | Sales@123 | sales |
| tech.sonu | Technician@123 | technician |
| support.anjali | Support@123 | support |
| marketing.neha | Marketing@123 | marketing |

## Important Modules

### Authentication (`server/auth.ts`)
- JWT access + refresh tokens
- bcrypt password hashing (12 rounds)
- Login lockout after 5 failures
- OTP system for patient auth
- Token revocation via database
- Role-based middleware: `requireAuth`, `requireAdminAuth`, `requireRole(...)`

### Storage Layer (`server/storage.ts`)
- `IStorage` interface defines all database operations
- `DatabaseStorage` class implements via Drizzle ORM
- Multi-tenant filtering via `tenantCondition()` helper
- Pagination helper: `parsePagination(page, limit)`
- Soft delete support for leads, testimonials, articles

### Routes (`server/routes.ts`)
- 60+ API endpoints organized by domain
- Input validation via Zod schemas
- HTML sanitization on all text inputs
- Audit logging for admin operations
- Auto-notifications on key events

### Logging (`server/logger.ts`)
- Structured JSON format
- PII field redaction (email, phone, password, medical data)
- Request ID tracking via UUID
- Duration measurement for all API calls

## NPM Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `NODE_ENV=development tsx server/index.ts` | Development with HMR |
| `build` | `tsx script/build.ts` | Production build |
| `start` | `NODE_ENV=production node dist/index.cjs` | Production run |
| `check` | `tsc` | TypeScript type checking |
| `db:push` | `drizzle-kit push` | Push schema to database |

## Key Libraries

| Library | Purpose |
|---------|---------|
| Express 5 | HTTP server |
| Drizzle ORM | Database queries |
| Zod | Runtime validation |
| bcrypt | Password hashing |
| jsonwebtoken | JWT tokens |
| React Query | Server state management |
| wouter | Client-side routing |
| shadcn/ui | UI components |
| Framer Motion | Animations |
| Recharts | Admin charts |
| Helmet | Security headers |
| express-rate-limit | API throttling |

## Code Conventions

- **TypeScript strict mode** enabled
- **ESM modules** (`"type": "module"` in package.json)
- **Path aliases**: `@/` → `client/src/`, `@shared/` → `shared/`
- **Validation**: All inputs validated with Zod before processing
- **Error handling**: Structured error responses with request IDs
- **Naming**: camelCase for code, snake_case for database columns
- **Soft deletes**: `deletedAt` timestamp instead of hard delete
- **Audit trail**: All admin actions logged to `audit_logs` table

## Common Development Tasks

### Add a new API endpoint
1. Define the Zod validation schema in `server/routes.ts`
2. Add the route handler in `registerRoutes()`
3. Implement storage method in `server/storage.ts` (add to `IStorage` interface + `DatabaseStorage` class)
4. Add audit logging if it's an admin operation

### Add a new database table
1. Define the table in `shared/schema.ts`
2. Create insert/select schemas with `createInsertSchema`
3. Export types with `$inferSelect` and Zod inference
4. Run `npm run db:push` to sync

### Add a new frontend page
1. Create the page component in `client/src/pages/`
2. Add lazy import and route in `client/src/App.tsx`
3. Add navigation link in `client/src/components/navbar.tsx` if needed

### Add a new UI component
1. Use shadcn/ui patterns in `client/src/components/ui/`
2. Import from `@/components/ui/component-name`

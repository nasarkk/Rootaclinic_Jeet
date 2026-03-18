# Project Architecture Overview

## Platform Identity

**Roota Hair Clinic** is a multi-tenant healthcare SaaS platform for hair loss diagnosis, treatment, and patient management. It operates as India's first hybrid hair clinic, combining at-home visits with digital healthcare delivery.

## Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, TypeScript, Vite 7, Tailwind CSS, Radix UI, Framer Motion |
| **Backend** | Node.js, Express 5, TypeScript |
| **Database** | PostgreSQL with Drizzle ORM |
| **Authentication** | JWT (access + refresh tokens), bcrypt, OTP-based patient auth |
| **State Management** | TanStack React Query (server state), React hooks (local state) |
| **Routing** | Wouter (frontend), Express Router (backend) |
| **Build** | Vite (client), esbuild (server), tsx (dev) |
| **UI Components** | shadcn/ui (Radix + Tailwind), Lucide icons, Recharts |
| **Email** | SendGrid API |
| **SMS** | Twilio API |
| **AI** | OpenAI GPT-4o-mini (photo analysis) |
| **Payments** | Stripe (checkout, subscriptions, webhooks) |
| **Security** | Helmet, CORS, express-rate-limit, PII log sanitization |

## Project Structure

```
Rootahairclinic/
├── client/                    # Frontend React application
│   └── src/
│       ├── App.tsx            # Root component with routing
│       ├── components/        # Shared UI components
│       │   ├── ui/            # shadcn/ui primitives (40+ components)
│       │   ├── navbar.tsx     # Main navigation
│       │   ├── footer.tsx     # Site footer
│       │   ├── floating-cta.tsx
│       │   ├── engagement-sidebar.tsx
│       │   ├── exit-intent-popup.tsx
│       │   └── social-proof-bar.tsx
│       ├── pages/             # 22 page components
│       ├── lib/               # Utilities (queryClient, tracking, hairScore)
│       └── hooks/             # Custom React hooks
├── server/                    # Backend Express application
│   ├── index.ts               # Server entry, middleware setup
│   ├── routes.ts              # All API route definitions (1600+ lines)
│   ├── auth.ts                # JWT auth, OTP, login lockout
│   ├── storage.ts             # Database access layer (IStorage interface)
│   ├── db.ts                  # PostgreSQL connection pool
│   ├── email.ts               # SendGrid email templates
│   ├── sms.ts                 # Twilio SMS integration
│   ├── logger.ts              # Structured JSON logging with PII redaction
│   ├── static.ts              # Production static file serving
│   ├── seed-sample-data.ts    # Comprehensive demo data seeder
│   └── vite.ts                # Vite dev server middleware
├── shared/
│   ├── schema.ts              # Drizzle ORM schema (21 tables + 2 chat tables)
│   └── models/chat.ts         # Chat/conversation schema
├── script/build.ts            # Production build (Vite + esbuild)
├── drizzle.config.ts          # Drizzle Kit configuration
├── vite.config.ts             # Vite configuration with path aliases
├── tailwind.config.ts         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies and scripts
```

## Major Modules

1. **Lead Management System** - Patient intake, assessment forms, hair health scoring
2. **Appointment Engine** - Home visit, clinic visit, video call scheduling
3. **Doctor Review System** - Clinical diagnosis, prescriptions, treatment plan assignment
4. **Parcel/Delivery Tracking** - Treatment kit shipping and delivery status
5. **Notification Engine** - Email, SMS, WhatsApp notification management
6. **Follow-Up Scheduler** - Patient check-ins, treatment reviews, callbacks
7. **Content Management** - Articles, FAQs, testimonials, product catalog
8. **Admin Dashboard** - Analytics, lead management, team management
9. **Patient Portal** - Self-service dashboard with OTP authentication
10. **Billing & Subscriptions** - Stripe-powered SaaS billing for clinic tenants
11. **AI Photo Analysis** - OpenAI-powered hair/scalp photo assessment
12. **Multi-Tenant System** - Tenant isolation, branch management, role-based access

## Data Flow

```
Patient → Website Assessment Form → Lead Created → Auto-Notification
    ↓
Admin Dashboard → Schedule Appointment → Home Visit
    ↓
Technician → Collect Samples → Doctor Review
    ↓
Doctor → Diagnosis + Treatment Plan → Ship Parcel
    ↓
Patient Dashboard → Track Progress → Follow-Ups
```

## Request Flow

```
Client Request → Express Middleware Stack:
  1. Helmet (security headers)
  2. CORS
  3. Rate Limiter (100 req/15min for API)
  4. JSON Body Parser (1MB limit)
  5. Request Logger (structured JSON, PII redacted)
  6. Route Handler → Auth Middleware → Controller → Storage Layer → PostgreSQL
  7. Global Error Handler
```

## Service Responsibilities

| Service | Responsibility |
|---------|---------------|
| `routes.ts` | API endpoint definitions, request validation, response formatting |
| `auth.ts` | JWT token lifecycle, password hashing, OTP management, login lockout |
| `storage.ts` | All database CRUD operations via Drizzle ORM |
| `email.ts` | Transactional email templates via SendGrid |
| `sms.ts` | SMS delivery via Twilio |
| `logger.ts` | Structured logging with PII sanitization |
| `seed-sample-data.ts` | Demo data generation for team onboarding |

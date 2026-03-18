# PROJECT BRAIN - Roota Hair Clinic Platform

## System Identity

**Name**: Roota Hair Clinic
**Type**: Multi-tenant Healthcare SaaS Platform
**Domain**: Trichology (Hair Health Diagnosis & Treatment)
**Market**: India (Tier-1 and Tier-2 cities)
**Model**: Hybrid clinic (at-home visits + digital treatment delivery)

## Architecture Summary

- **Monorepo**: Single repository with client/, server/, shared/ directories
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + shadcn/ui
- **Backend**: Express 5 + TypeScript + Drizzle ORM
- **Database**: PostgreSQL (23 tables, multi-tenant)
- **Auth**: JWT (access + refresh) + OTP for patients
- **Payments**: Stripe (SaaS subscriptions)
- **Email**: SendGrid
- **SMS**: Twilio
- **AI**: OpenAI GPT-4o-mini (photo analysis)

## Core Business Logic

### Patient Lifecycle
```
Assessment → Lead → Contact → Appointment → Sample Collection → Doctor Review → Treatment Plan → Parcel Shipped → Follow-Up → Completion
```

### Revenue Streams
1. Treatment plans: Rs. 4,999 - Rs. 24,999
2. Product sales (serums, supplements, shampoos)
3. Hair transplant referrals
4. SaaS subscriptions for other clinics

## Database Tables (23)

**Tenant/Auth**: tenants, branches, users, revoked_tokens, otp_codes, login_lockouts, subscriptions, plans (8)
**Patient Journey**: leads, appointments, doctor_reviews, parcels, notifications, follow_ups, treatment_plans (7)
**Content**: testimonials, articles, faqs, products, contact_submissions (5)
**System**: audit_logs, conversations, messages (3)

## User Roles (8 + patient)

super_admin, admin, doctor, sales, marketing, technician, finance, support, patient (OTP)

## API Structure (60+ endpoints)

- Public: /api/leads, /api/testimonials, /api/articles, /api/faqs, /api/products, /api/contact, /api/treatment-plans
- Auth: /api/admin/login, /api/admin/refresh, /api/admin/logout
- Admin: /api/admin/leads, /api/admin/appointments, /api/admin/reviews, /api/admin/parcels, /api/admin/notifications, /api/admin/follow-ups, /api/admin/analytics, /api/admin/users, /api/admin/branches, /api/admin/audit-logs
- Patient: /api/patient/:leadId/* (OTP auth)
- Billing: /api/billing/subscription, /api/billing/plans, /api/billing/create-checkout
- AI: /api/analyze-photo

## Frontend Pages (22)

Home, Assessment, At-Home, Science, Results, Knowledge, About, Doctors, How-It-Works, Pricing, Hair-Loss (Male/Female/Kids), Hair-Diseases, Hair-Transplant, Dr-Ritesh, Products/Shop, Privacy, Terms, Admin, Dashboard, Not-Found

## Security Features

- Helmet security headers
- Rate limiting (API, login, lead creation, contact, photo analysis)
- JWT token revocation
- Login lockout (5 attempts, 15-min)
- PII log redaction
- Input validation (Zod)
- HTML sanitization
- Audit logging
- Soft deletes
- Multi-tenant data isolation
- CORS with credentials

## Key Files

| File | Lines | Purpose |
|------|-------|---------|
| server/routes.ts | ~1600 | All API endpoints |
| server/storage.ts | ~830 | Database operations |
| shared/schema.ts | ~548 | Database schema |
| server/auth.ts | ~350 | Authentication |
| client/src/App.tsx | ~143 | Frontend routing |
| server/seed-sample-data.ts | ~347 | Demo data |
| server/email.ts | ~164 | Email templates |

## Environment Variables

**Required**: DATABASE_URL, JWT_SECRET, ADMIN_PASSWORD
**Optional**: SENDGRID_API_KEY, TWILIO_*, AI_INTEGRATIONS_OPENAI_*, STRIPE_SECRET_KEY

## Development Commands

```bash
npm run dev        # Development (port 5000)
npm run build      # Production build
npm start          # Production run
npm run db:push    # Push schema
npm run check      # TypeScript check
```

## Auto-Seeding

On startup, the system seeds:
- Default tenant + admin user
- Testimonials, FAQs, articles
- Treatment plans, branches, products
- 25 sample leads with appointments, reviews, parcels, follow-ups, notifications
- Staff accounts (doctor, sales, technician, support, marketing)
- 50 audit log entries

# Roota Hair Clinic Platform

## Overview
A premium hybrid hair clinic web platform for **Roota Hair Clinic** — combining online convenience with offline service (at-home technician visits). Full operational health-tech platform: lead generation, patient onboarding, technician scheduling, doctor review, treatment plan management, notification system, analytics dashboard, and patient portal. Enterprise-grade multi-tenant SaaS architecture with DB-backed auth, OTP login, and subscription billing.

## Tech Stack
- **Frontend**: React + TypeScript, Vite, Wouter (routing), TanStack Query v5, ShadCN UI, Framer Motion, Tailwind CSS
- **Backend**: Express.js 5, Node.js 20, TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **AI**: OpenAI integration for patient chat assistant
- **Auth**: JWT (jsonwebtoken) + bcrypt password hashing + RBAC + OTP verification + DB-backed token revocation
- **Security**: Helmet, CORS, express-rate-limit, structured logging, XSS sanitization, multi-tenant isolation
- **Fonts**: Playfair Display (headings), Inter (body)
- **Color Palette**: Deep Clinical Teal primary (#1F6F66), Soft Medical Aqua secondary (#57C5B6), Warm Clinical Ivory background (#F7F5F0), Charcoal Medical Gray dark (#1C1F1E), Soft Graphite text (#5F6B69), Premium Gold accent (#C7A96B). Distribution: 70% neutral, 20% teal, 10% aqua
- **Logo**: AI-generated transparent logos (`roota-logo-new.png` for navbar light mode, `roota-logo-dark.png` for footer and dark mode); uses `dark:hidden`/`hidden dark:block` pattern for mode switching

## Production Architecture
- **Health endpoint**: `GET /health` — returns `{"status":"ok"}` with DB connectivity check
- **Graceful shutdown**: SIGTERM/SIGINT handlers close HTTP server and DB pool
- **Security headers**: Helmet (HSTS, X-Content-Type-Options, X-Frame-Options, etc.)
- **Rate limiting**: 100 req/15min on `/api/`, 10 req/15min on login, 5 req/15min on lead creation, 5/15min on contact, 10/15min on photo analysis, 5/15min on OTP requests
- **Request size limits**: 1MB JSON/URL-encoded
- **DB Pool**: max 20 connections, 30s idle timeout, 5s connection timeout
- **Code splitting**: React.lazy for all 20+ page routes, Suspense boundaries
- **Image optimization**: All images WebP format (88% size reduction from PNG/JPG)
- **Tracking**: Configurable GTM/GA4/Meta Pixel via VITE_GTM_ID, VITE_GA4_ID, VITE_META_PIXEL_ID env vars
- **SEO**: sitemap.xml, robots.txt, JSON-LD schema, Open Graph, canonical tags

## Enterprise Upgrades (Completed)

### DB-Backed Token Revocation
- `revoked_tokens` table: id, token (indexed), userId, revokedAt, expiresAt
- `revokeTokenDb()` / `isTokenRevokedDb()` replace in-memory Set — survives server restarts
- Automatic hourly cleanup of expired revoked tokens via `startTokenCleanupJob()`
- Both `requireAuth` and `requirePatientAuth` are async DB-checked middleware

### OTP-Based Patient Login
- `otp_codes` table: id, phone (indexed), code, expiresAt, verified, attempts, createdAt
- 2-step flow: `POST /api/patient/request-otp` → `POST /api/patient/verify-otp`
- 6-digit OTP with 5-minute expiry, max 3 verification attempts per code
- SMS delivery via Twilio when configured (TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER); falls back to console log
- Rate limited: 5 OTP requests per 15 min
- Dashboard UI: phone input → Send OTP → OTP input → Verify → dashboard
- Resend OTP with 30-second cooldown timer

### Multi-Tenant Isolation (tenantId) — FULLY SCOPED
- `tenants` table: id, name, slug (unique), email, phone, plan, isActive, createdAt, updatedAt
- `tenantId` FK on ALL data tables: leads, appointments, doctor_reviews, parcels, notifications, follow_ups, treatment_plans, testimonials, articles, faqs, contact_submissions, branches, users, audit_logs
- Default tenant "Roota Hair Clinic" (id=1) seeded on startup
- JWT payload includes `tenantId` claim (both admin and patient tokens)
- `getTenantId(req)` helper extracts tenantId from JWT
- ALL storage methods (list, getById, update, delete, bulkUpdate) accept tenantId param with WHERE clause enforcement
- ALL admin PATCH/DELETE routes pass `getTenantId(req)` — no cross-tenant data access possible
- ALL admin create endpoints auto-assign tenantId from JWT
- Backfill on startup: existing records with NULL tenantId set to default tenant
- `leads.phone` unique per (tenantId, phone) — two tenants can have same patient phone

### Subscription Billing (Real Stripe Integration)
- `plans` table: id, name, stripePriceId, price, interval, maxBranches, maxUsers, features (text[]), isActive
- `subscriptions` table: id, tenantId FK, stripeCustomerId, stripeSubscriptionId, plan, status, currentPeriodStart/End
- 3 default plans seeded: Starter (₹2,999/mo, 1 branch, 5 users), Professional (₹7,999/mo, 3 branches, 15 users), Enterprise (₹19,999/mo, unlimited)
- `GET /api/billing/plans` — returns all active plans
- `GET /api/billing/subscription` — returns real subscription from DB (falls back to starter if none)
- `POST /api/billing/create-checkout` — creates Stripe Checkout Session (requires STRIPE_SECRET_KEY + stripePriceId on plan)
- `POST /api/billing/portal` — creates Stripe Customer Portal session
- `POST /api/billing/webhook` — handles checkout.session.completed, subscription.updated/deleted, invoice.payment_failed
- Billing tab in admin dashboard (super_admin): plan comparison cards, usage summary, upgrade buttons
- Graceful degradation: returns 503 if STRIPE_SECRET_KEY not set

### Security Hardening
- Contact form rate limited (5/15min)
- Photo analysis rate limited (10/15min) + requires auth
- Photo analysis returns proper HTTP error codes (500/503 instead of 200)
- Contact submissions viewer: `GET /api/admin/contact-submissions` (admin only)
- Contacts tab in admin dashboard
- Lead soft-delete: `DELETE /api/admin/leads/:id` (admin only, sets deletedAt)
- Soft-delete button in leads table UI with confirmation
- DB-backed login lockout: `login_lockouts` table (survives server restarts, 5 fails = 15min lock)
- Legacy phone-only patient login removed — only OTP flow grants patient JWT

## Authentication & Authorization
- **JWT-based auth** with access tokens (24h) and refresh tokens (7d)
- **DB-backed token revocation** — revoked tokens stored in `revoked_tokens` table, checked on every request
- **bcrypt** password hashing (12 rounds)
- **RBAC roles**: super_admin, admin, doctor, sales, marketing, technician, finance, support
- **Login protection**: Rate-limited (10/15min), account lockout after 5 failed attempts
- **Token refresh**: `POST /api/admin/refresh`
- **Logout**: `POST /api/admin/logout` (DB-backed token revocation)
- **Patient auth**: 2-step OTP: `POST /api/patient/request-otp` → `POST /api/patient/verify-otp` (JWT with leadId + tenantId claims)
- **IDOR protection**: Patient endpoints verify JWT leadId matches URL leadId (admin bypass)
- **Default admin**: Auto-seeded from ADMIN_PASSWORD env var (username: "admin", tenantId: 1)
- **Multi-tenant JWT**: All tokens include `tenantId` claim for data isolation

## Security Hardening (Gold Standard — Completed)
- All admin endpoints require JWT Bearer token + role check
- All patient endpoints require patient authentication with ownership verification
- All chat endpoints require authentication
- DB-backed token revocation enforced at middleware level (async isTokenRevokedDb check)
- XSS sanitization on ALL user-submitted text fields before storage (sanitizeHtml + sanitizeObject)
- PII stripped from logs (passwords, emails, phone, medical data redacted)
- Structured JSON logging with request IDs (X-Request-Id header)
- Input validation on ALL endpoints including PATCH (Zod schemas with field whitelists)
- PATCH endpoints block forbidden fields (id, leadId, createdAt, updatedAt, deletedAt)
- Audit trail logging (who, what, when, before/after values, IP, request ID)
- Soft delete for leads, testimonials, and articles with update protection
- Login attempt tracking with lockout
- deletedAt stripped from all public API responses
- Patient lookup returns only safe fields (no medicalHistory, address, email)
- Multi-tenant data isolation at storage query level

## Database Hardening (Completed)
- **6 FK constraints** enforced (appointments, doctor_reviews, parcels, notifications, follow_ups → leads)
- **treatmentPlanId FK** on doctor_reviews → treatment_plans (SET NULL on delete)
- **tenantId FK** on all data tables → tenants (SET NULL on delete)
- **16+ custom indexes** on frequently queried columns (phone, status, source, created_at, lead_id, tenant_id, etc.)
- **Unique constraint** on leads.phone, tenants.slug
- **updatedAt columns** on all mutable tables (including notifications, faqs)
- **deletedAt columns** (soft delete) on leads, testimonials, articles
- **readAt column** on notifications for patient read tracking
- **consent field** on leads table
- **audit_logs table** with user_id, action, table_name, old/new values, IP, request_id
- **Pagination** on all list endpoints (max 100 per page, default 20)
- **SQL-level aggregation** for analytics (no more JS in-memory loops)
- **Hourly cleanup** of expired revoked tokens and OTP codes

## Project Structure
```
client/src/
  pages/
    home.tsx          - Homepage: hero → activity ticker → diagnostic lab → microscopic diagnosis → density chart → hair science anatomy → professional diagnosis → diagnostic visit → conditions grid → treatment timeline → results showcase → transplant-last-option → doctor team → diagnosis wizard → research library → stats → testimonials → FAQ → CTA
    assessment.tsx    - 5-step clinical diagnostic booking flow (Pre-Assessment → Photo Upload → Diagnostic Method → Appointment → Confirm) with Hair Health Score + consent + preparation instructions
    diagnostic-report.tsx - Premium diagnostic report dashboard (sample data): hair health score gauge, microscopic analysis, density measurement, risk factors, doctor diagnosis, treatment recommendations
    at-home.tsx       - At-Home Experience page
    science.tsx       - Hair science educational page + medical disclaimer
    results.tsx       - Photo grid gallery (17 images, treatment-first category filters with Treatment Results as default tab), lightbox, case studies, diagnostic CTA
    knowledge.tsx     - Knowledge Hub (articles with categories, published filter)
    about.tsx         - About page with contact form
    doctors.tsx       - Doctor profiles + support team page
    how-it-works.tsx  - Standalone How It Works page
    pricing.tsx       - Treatment plans & pricing comparison cards
    hair-loss-male.tsx   - Male hair loss (Norwood scale, causes, treatments)
    hair-loss-female.tsx - Female hair loss (Ludwig scale, life stages)
    hair-loss-kids.tsx   - Children's hair loss (conditions, gentle approach)
    hair-diseases.tsx    - Hair & scalp diseases reference (10 conditions)
    hair-transplant.tsx  - Hair transplant service (FUE vs FUT)
    dr-ritesh.tsx     - Dr. Ritesh profile page
    admin.tsx         - Admin dashboard (WordPress-style left sidebar, 15 tabs in 6 groups: OVERVIEW/CRM/PATIENT CARE/INSIGHTS/CONTENT/SYSTEM, Dashboard overview landing, JWT auth, RBAC-filtered, branch selector, mobile hamburger, badge counts, bulk ops, audit logs, user management, contacts, billing)
    dashboard.tsx     - Patient dashboard (OTP login, mark-read notifications, request callback, treatment plans)
    privacy.tsx       - Privacy Policy page
    terms.tsx         - Terms of Service page
  components/
    navbar.tsx        - Sticky navbar with dark mode toggle
    footer.tsx        - Premium footer with 5-column layout
    microscopic-diagnosis.tsx - Interactive microscopic scalp diagnosis with toggle conditions (healthy/miniaturized/blocked/inflamed)
    hair-science-diagram.tsx - Interactive hair follicle anatomy diagram with hover/tap explanations
    hair-density-chart.tsx - Animated follicle density measurement visualization (before/after)
    conditions-grid.tsx - "Conditions We Diagnose & Treat" grid cards linking to condition pages
    diagnostic-case-cards.tsx - Rich diagnostic story cards with hover micro-interactions (diagnosis/root cause/treatment)
    treatment-timeline.tsx - Interactive 5-phase treatment journey timeline with slider
    transplant-last-option.tsx - "Why Transplant is Last Option" 4-step educational funnel
    diagnosis-wizard.tsx - 3-step mini assessment wizard (gender/area/CTA) leading to full assessment
    diagnostic-lab.tsx - "Inside Our Hair Diagnostic Lab" section (3 equipment cards: scalp microscope, follicle density scanner, hair shaft analyzer)
    research-library.tsx - Research articles preview fetching from /api/articles
    engagement-sidebar.tsx - Engagement sidebar with quiz, chat, booking (lazy loaded)
    exit-intent-popup.tsx - Exit intent popup (lazy loaded)
    social-proof-bar.tsx - Social proof bar (lazy loaded)
    scroll-reveal.tsx - Framer Motion scroll animation wrapper
  hooks/
    use-page-meta.ts  - SEO meta tag management per page
  lib/
    tracking.ts       - GTM/GA4/Meta Pixel tracking + event helpers
    hairScore.ts      - Hair Health Score algorithm
    queryClient.ts    - TanStack Query config
  public/
    robots.txt        - Search engine crawl directives
    sitemap.xml       - XML sitemap for all public routes

server/
  index.ts            - Express server with security middleware, structured logging, health endpoint, graceful shutdown, cleanup jobs
  routes.ts           - All API routes with JWT auth, RBAC, Zod validation, pagination, audit logging, XSS sanitization, tenant scoping
  storage.ts          - DatabaseStorage with pagination, SQL aggregation, soft delete, audit logs, tenant-scoped queries
  auth.ts             - JWT auth system (login, RBAC, token management, bcrypt, patient auth, DB token revocation, OTP, tenant helpers)
  logger.ts           - Structured JSON logging with PII sanitization, request IDs
  static.ts           - Production static file serving + SPA fallback
  db.ts               - Drizzle database connection (pg Pool, max 20, timeouts configured)
  replit_integrations/chat/ - AI chat routes (authenticated, validated, structured logging)

shared/
  schema.ts           - Drizzle schema with FK constraints, indexes, Zod validation, tenant/billing tables
  models/chat.ts      - Chat conversation/message models
```

## Multi-Location / Branch Support
- **branches table**: id, name, city, state, address, phone, email, isActive, tenantId FK, createdAt, updatedAt
- **3 default branches seeded**: Mumbai, Delhi NCR, Bangalore
- **branchId FK** on leads, appointments, users (nullable, SET NULL on delete)
- **Branch CRUD API**: GET/POST/PATCH /api/admin/branches (super_admin only)
- **Branch filter**: All data views (leads, appointments, analytics) filterable by branchId query param
- **Branches tab** in admin dashboard (super_admin only) with full CRUD UI
- **Global branch selector** in admin header filters all data views
- **Branch column** shown in leads and appointments tables
- **Auto-assignment**: Leads with city matching a branch city are auto-assigned

## Patient Journey Improvements
- **OTP-based patient auth**: Dashboard uses POST /api/patient/request-otp → verify OTP → JWT stored in localStorage → Bearer token on all requests
- **Auto-login**: Returns to dashboard with valid JWT without re-entering phone
- **Mark as Read**: Notifications have "Mark Read" button (PATCH endpoint), read notifications visually dimmed
- **Request Callback**: Creates follow-up entry via POST /api/patient/:leadId/request-callback
- **Treatment plan details**: Pricing breakdown, duration, features visible in dashboard
- **Proper logout**: Clears JWT from localStorage, resets state, clears query cache
- **Structured address**: Assessment form collects city, state, pincode (in addition to address)
- **Consent checkbox**: Legal consent text in assessment form Step 4
- **In-app success**: Assessment completion redirects to patient dashboard (not WhatsApp)

## Admin Operations Improvements
- **RBAC tab filtering**: Admin tabs filtered by role:
  - super_admin/admin: All tabs + Users + Audit Logs + Branches + Contacts + Billing (super_admin only)
  - doctor: Leads (read-only), Reviews, Follow-ups, Analytics
  - sales/marketing: Leads, Appointments, Analytics, Content
  - technician: Appointments, Parcels
  - finance: Analytics, Leads (read-only)
  - support: Leads, Notifications, Follow-ups
- **Audit Log Viewer**: Filterable by action, table, username, date range; expandable rows with JSON diff
- **User Management UI**: Create/edit/delete staff, assign roles and branches, change passwords
- **CSV Export**: GET /api/admin/leads/export returns CSV; "Export CSV" button in leads tab
- **Bulk Operations**: Checkbox selection + bulk status update (PATCH /api/admin/leads/bulk, max 100)
- **Patient Timeline**: Expandable lead rows show chronological timeline of appointments, reviews, parcels, notifications, follow-ups
- **Contact Submissions**: View all contact form submissions in admin (contacts tab)
- **Lead Soft-Delete**: Delete button on lead rows with confirmation dialog
- **Billing Management**: Plan comparison, usage metrics, upgrade buttons (super_admin only)

## Database Tables
- **tenants** - SaaS tenants (name, slug unique, email, phone, plan, isActive)
- **branches** - Clinic locations (name, city, state, address, phone, email, isActive, tenantId FK)
- **leads** - Patient assessments (FK target, phone unique per tenant, consent, city/state/pincode, branchId FK → branches, tenantId FK, indexed)
- **testimonials** - Patient testimonials (soft delete, videoUrl support, tenantId FK)
- **articles** - Knowledge hub articles (soft delete, unique slug, tenantId FK)
- **faqs** - FAQ entries (with createdAt/updatedAt timestamps, tenantId FK)
- **contact_submissions** - Contact form submissions (tenantId FK)
- **appointments** - Technician scheduling (FK → leads, branchId FK → branches, tenantId FK)
- **doctor_reviews** - Doctor diagnosis, prescription (FK → leads, FK → treatment_plans, tenantId FK)
- **parcels** - Package tracking (FK → leads, tenantId FK)
- **treatment_plans** - Treatment plans with pricing (tenantId FK)
- **notifications** - Auto/manual notifications (FK → leads, readAt, tenantId FK)
- **follow_ups** - Follow-up scheduling (FK → leads, completedAt, tenantId FK)
- **users** - User accounts (role, unique username, bcrypt passwords, branchId FK, tenantId FK)
- **audit_logs** - Audit trail (indexed: user_id/table_name/created_at)
- **revoked_tokens** - DB-backed token blacklist (token indexed, auto-cleaned hourly)
- **otp_codes** - OTP verification codes (phone indexed, 5-min expiry, max 3 attempts)
- **plans** - Subscription plan definitions (name, price, maxBranches, maxUsers, features)
- **subscriptions** - Tenant subscriptions (tenantId FK, stripe IDs, plan, status, period dates)
- **conversations** / **messages** - AI chat history

## API Routes
### Public
- `GET /health` - Health check (DB connectivity)
- `POST /api/leads` - Create lead (Zod validated, unique phone, rate-limited 5/15min, XSS sanitized)
- `GET /api/testimonials` - Testimonials (soft-delete filtered, deletedAt stripped)
- `GET /api/articles` - Published articles (soft-delete filtered, deletedAt stripped)
- `GET /api/faqs` - FAQs
- `POST /api/contact` - Contact form (Zod validated, XSS sanitized, rate-limited 5/15min)
- `GET /api/treatment-plans` - Treatment plans
- `POST /api/analyze-photo` - AI photo analysis (auth required, rate-limited 10/15min)

### Admin (requires JWT Bearer token + role)
- `POST /api/admin/login` - JWT auth (rate-limited, lockout protection, includes tenantId in JWT)
- `POST /api/admin/refresh` - Refresh access token
- `POST /api/admin/logout` - DB-backed token revocation
- `GET /api/admin/me` - Current user info (includes tenantId)
- `GET /api/admin/stats` - Dashboard stats (tenant-scoped)
- `GET /api/admin/analytics` - Analytics with optional startDate/endDate/branchId params (tenant-scoped)
- `GET /api/admin/leads|appointments|reviews|parcels|notifications|follow-ups` - Paginated lists (tenant-scoped, branchId filter)
- `POST /api/admin/appointments|reviews|parcels|notifications|follow-ups` - Create (tenant auto-assigned from JWT)
- `PATCH /api/admin/leads|appointments|reviews|parcels|follow-ups/:id` - Update (field whitelist, enum validation, audit logged)
- `DELETE /api/admin/leads/:id` - Soft-delete lead (admin only)
- `POST/PATCH/DELETE /api/admin/testimonials|articles|treatment-plans[/:id]` - CRUD (tenant auto-assigned)
- `GET/POST/PATCH /api/admin/users[/:id]` - User management (super_admin only, tenant auto-assigned)
- `POST /api/admin/users/:id/change-password` - Change password (self or super_admin)
- `GET/POST/PATCH /api/admin/branches[/:id]` - Branch management (super_admin only, tenant auto-assigned)
- `GET /api/admin/audit-logs` - Audit log viewer (super_admin/admin, filterable)
- `GET /api/admin/leads/export` - CSV export (tenant-scoped, filtered by status/branchId/dateRange)
- `PATCH /api/admin/leads/bulk` - Bulk status update (max 100 items)
- `GET /api/admin/contact-submissions` - Contact submissions (admin only, tenant-scoped)
- `GET /api/billing/plans` - Available subscription plans
- `GET /api/billing/subscription` - Current tenant subscription (super_admin only)

### Patient (requires patient auth token via OTP)
- `POST /api/patient/request-otp` - Request OTP (rate-limited 5/15min, logged to console)
- `POST /api/patient/verify-otp` - Verify OTP and get JWT (returns token + leadId + fullName)
- `GET /api/patient/lookup?phone=X` - Patient lookup (IDOR protected)
- `GET /api/patient/:leadId/appointments|reviews|parcels|notifications|follow-ups` - Patient data (IDOR protected)
- `PATCH /api/patient/:leadId/notifications/:id/read` - Mark notification as read
- `POST /api/patient/:leadId/request-callback` - Request callback (creates follow-up)

### Chat (requires authentication)
- `GET/POST /api/conversations` - List/create conversations
- `GET/DELETE /api/conversations/:id` - Get/delete conversation
- `POST /api/conversations/:id/messages` - Send message (validated, AI model configurable via AI_CHAT_MODEL env var)

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection
- `JWT_SECRET` - JWT signing secret (auto-generated)
- `JWT_EXPIRY` - Access token expiry (default: 24h)
- `JWT_REFRESH_EXPIRY` - Refresh token expiry (default: 7d)
- `ADMIN_PASSWORD` - Initial admin account password
- `AI_INTEGRATIONS_OPENAI_API_KEY` / `AI_INTEGRATIONS_OPENAI_BASE_URL` - OpenAI (auto-configured)
- `AI_CHAT_MODEL` - AI chat model (default: gpt-4o-mini)
- `VITE_GTM_ID` - Google Tag Manager ID (optional)
- `VITE_GA4_ID` - Google Analytics 4 ID (optional)
- `VITE_META_PIXEL_ID` - Meta/Facebook Pixel ID (optional)

## UI/UX & Feature Improvements (Initiative 5)

### Email Notifications (`server/email.ts`)
- SendGrid-based email delivery for key patient lifecycle events
- Assessment confirmation, appointment scheduled, review completed, treatment shipped, new lead alerts
- Branded HTML templates with Roota clinic styling
- Graceful fallback: logs to console when SENDGRID_API_KEY not set
- Env vars: `SENDGRID_API_KEY`, `EMAIL_FROM`, `EMAIL_FROM_NAME`

### SMS OTP Delivery (`server/sms.ts`)
- Twilio-based SMS for OTP codes
- Env vars: `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER`
- Graceful console fallback when not configured

### Admin Improvements
- **Action Required alerts**: Clickable banner showing new leads, overdue follow-ups, pending reviews
- **Loading skeletons**: Table/card skeleton placeholders replace spinners throughout admin
- **Contextual empty states**: Guidance messages with action buttons when tabs are empty
- **Status change dialogs**: Optional notes on status transitions, workflow prompts (contacted → schedule, completed → review)
- **Billing polish**: Stripe setup instructions when unconfigured, plan badge in header, usage metrics
- **PDF export**: Printable doctor review documents with clinic branding
- **CSV export**: Appointments and follow-ups exportable as CSV
- **Recharts analytics**: Professional interactive charts (area, pie, bar) with date range filtering

### Patient Experience
- **Welcome card**: "What Happens Next" onboarding for new patients, auto-hides after first appointment
- **Assessment success screen**: Celebration screen with hair score gauge before dashboard redirect
- **Floating WhatsApp**: Global floating CTA button on all pages
- **Mobile touch fixes**: 44px touch targets, swipe gestures on carousel, OTP paste support, overflow fixes

### Content Readiness
- Loading skeletons on Results, Knowledge Hub, Pricing pages
- Fallback content when sections are loading
- Published filter verification for articles

### Shop / Products (`/shop`)
- `products` table: id, tenantId, name, description, price, originalPrice, image, category, inStock, externalUrl, featured, sortOrder
- GET `/api/products?category=X` public API
- 10 seeded products across categories: serum, shampoo, supplement, oil, treatment, kit
- Category filter buttons, product cards with badges (Bestseller, Sale), enquiry via WhatsApp
- "Shop" link in navbar

### Google Maps in Footer
- Embedded Google Maps iframe showing Mira Road, Mumbai clinic location
- Responsive aspect ratio, lazy loading

### Video Testimonials (Instagram + YouTube)
- video-slider.tsx supports both YouTube and Instagram reel URLs
- Instagram reels render as vertical (9:16) cards with Instagram-style profile badge
- YouTube videos render as horizontal (16:9) cards with thumbnails
- Modal player supports both embed formats

### Page-Specific FAQs
- Reusable `PageFaqSection` component (`client/src/components/page-faq.tsx`)
- FAQs seeded for categories: pricing, at_home, how_it_works, transplant (4-5 each)
- Added to pricing.tsx, at-home.tsx, how-it-works.tsx, hair-transplant.tsx

### Sample Data (for team reference)
- `server/seed-sample-data.ts` seeds comprehensive data on startup (if < 10 leads exist)
- 25 sample leads with realistic Indian names, cities, hair conditions, statuses
- 40+ appointments (home_visit, clinic_visit, video_call) with technicians
- 11 doctor reviews with diagnoses and prescriptions
- 11 parcels with tracking numbers and courier names
- 31 follow-ups (check_in, treatment_review, callback, etc.)
- 51 notifications (email/sms templates)
- 50+ audit logs tracking admin actions
- Staff accounts seeded: dr.ritesh (doctor), dr.priyanka (doctor), sales.ravi (sales), tech.sonu (technician), support.anjali (support), marketing.neha (marketing)
- Staff password format: Role@123 (e.g., Doctor@123, Sales@123)

## Deployment
- **Dev**: `npm run dev` (port 5000)
- **Build**: `npm run build` (outputs to `dist/`)
- **Start**: `npm run start` (runs `node dist/index.cjs`)
- **DB Push**: `npx drizzle-kit push`
- **Deployment target**: Autoscale
- **Build command**: `npm run build`
- **Run command**: `npm run start`

## Important Notes
- Project files are at workspace root (not in a subdirectory)
- Company name is **Roota Hair Clinic** (not Ruta)
- Admin page at `/admin` — login with username "admin" + ADMIN_PASSWORD
- Admin auth uses JWT Bearer tokens (Authorization header) with tenantId claim
- Patient login uses 2-step OTP verification (OTP logged to server console in dev mode)
- Dark mode toggle in navbar, localStorage key `roota-theme`
- All images use WebP format for optimal performance
- Engagement sidebar, exit intent popup, and social proof bar are lazy loaded
- Token/OTP cleanup runs hourly via setInterval
- TenantId backfill runs on startup: all NULL tenantId records → default tenant
- `PLATFORM_REPORT.md` — Comprehensive platform audit report (PRD gap analysis, 10-module audit, scorecard, improvement roadmap)

# Roota Hair Clinic - Complete Application Review

**Prepared for: Roota Hair Clinic Team**
**Date: March 2026**
**Version: 1.0**

---

## 1. Executive Summary

Roota Hair Clinic is a full-stack healthcare SaaS platform designed for hair loss diagnosis, treatment management, and patient engagement. Positioned as **India's first hybrid hair clinic**, it combines digital healthcare delivery with at-home clinical visits.

The platform serves three primary user groups:
- **Patients** — Online assessments, treatment tracking, and appointment management
- **Clinic Staff** — Lead management, scheduling, doctor reviews, and operational workflows
- **Super Admins** — Multi-tenant management, billing, user administration, and audit oversight

**Live URL:** rootahaircliniczip-2.replit.app

---

## 2. Technology Stack

| Layer | Technology |
|:---|:---|
| Frontend | React 18, TypeScript, Vite 7, Tailwind CSS |
| UI Components | Radix UI (shadcn/ui), Framer Motion animations |
| Routing | Wouter (lightweight React router) |
| State Management | TanStack Query v5 (server state), React hooks (local state) |
| Backend | Express.js 5, Node.js 20, TypeScript |
| Database | PostgreSQL with Drizzle ORM |
| Authentication | JWT (access + refresh tokens), bcrypt password hashing, OTP verification |
| AI | OpenAI GPT-4o-mini (chat assistant, photo analysis) |
| Payments | Stripe (subscriptions, checkout, customer portal) |
| SMS | Twilio (OTP delivery, notifications) |
| Email | SendGrid (transactional emails) |
| Hosting | Replit Autoscale Deployment |

---

## 3. Public-Facing Website (Patient Experience)

### 3.1 All Pages

| Page | URL Path | Purpose |
|:---|:---|:---|
| Homepage | `/` | Hero section with doctor photos, service overview, trust indicators (22 years experience, 10,000+ assessments), testimonials, FAQ, and call-to-action buttons |
| How It Works | `/how-it-works` | 4-step breakdown: Register, Home Visit, Doctor Review, Treatment Delivery |
| At-Home Service | `/at-home` | Explains the clinical-grade at-home diagnostic process, sample collection, and safety protocols |
| Hair Loss (Male) | `/hair-loss/male` | Male pattern baldness information, Norwood scale, causes, and treatment options |
| Hair Loss (Female) | `/hair-loss/female` | Female hair thinning, Ludwig scale, hormonal causes, and life-stage considerations |
| Hair Loss (Kids) | `/hair-loss/kids` | Pediatric hair loss conditions and gentle treatment approaches |
| Hair Diseases | `/hair-diseases` | Reference page covering 10 scalp and hair conditions (Alopecia Areata, Seborrheic Dermatitis, etc.) |
| Hair Transplant | `/hair-transplant` | FUE vs FUT surgical restoration procedures |
| Science | `/science` | Educational content on hair biology, DHT, nutrition, and clinical treatments |
| Results | `/results` | Before/after photo gallery with category filters, lightbox viewer, and case studies |
| Doctors | `/doctors` | Medical team profiles, dermatologists, and trichologists |
| Dr. Ritesh Profile | `/dr-ritesh` | Dedicated profile page for the lead surgeon/founder |
| About Us | `/about` | Clinic mission, values, team, and contact form |
| Pricing | `/pricing` | Treatment plan comparison cards with pricing details |
| Shop | `/shop` | E-commerce interface for hair care products and treatment kits (10 products across 6 categories) |
| Knowledge Hub | `/knowledge` | Blog/article listing with category filters |
| Article Detail | `/knowledge/:slug` | Individual article view |
| Assessment | `/assessment` | Multi-step patient intake form with Hair Health Score calculation |
| Patient Dashboard | `/dashboard` | Patient portal (OTP login required) |
| Admin Dashboard | `/admin` | Staff operations portal (JWT login required) |
| Privacy Policy | `/privacy` | Legal data protection policies |
| Terms of Service | `/terms` | Legal terms and conditions |

### 3.2 Key Patient Features

- **Hair Health Assessment**: A multi-step form collecting personal details, hair condition, lifestyle factors, and medical history. Calculates a Hair Health Score and books a free home visit.
- **AI Photo Analysis**: Patients can upload hair photos for AI-powered analysis using GPT-4o-mini.
- **Consent Management**: Legal consent checkbox with medical disclaimer in the assessment form.
- **OTP-Based Login**: Patients authenticate using their phone number and a 6-digit OTP (no passwords needed).
- **Patient Dashboard**: After login, patients can view their appointments, doctor reviews, treatment parcels, notifications, and follow-ups.
- **Mark Notifications as Read**: Patients can manage their notification status.
- **Request Callback**: One-click callback request that creates a follow-up task for the clinic team.

### 3.3 Engagement & Conversion Tools

- **Engagement Sidebar**: Interactive tool with quiz, chat assistant, and booking options (lazy loaded)
- **Exit Intent Popup**: Triggered when a user moves to leave the site (lazy loaded)
- **Floating WhatsApp CTA**: Persistent button on all pages for instant communication
- **Social Proof Bar**: Displays trust indicators (lazy loaded)
- **Video Testimonials**: Supports both YouTube and Instagram Reel embeds with modal player

### 3.4 SEO & Analytics

- **Sitemap**: XML sitemap covering all public routes (`/sitemap.xml`)
- **Robots.txt**: Search engine crawl directives
- **JSON-LD Schema**: Structured data for rich search results
- **Open Graph Tags**: Social media sharing optimization
- **Canonical URLs**: Prevents duplicate content issues
- **Google Tag Manager**: Configurable via `VITE_GTM_ID`
- **Google Analytics 4**: Configurable via `VITE_GA4_ID`
- **Meta/Facebook Pixel**: Configurable via `VITE_META_PIXEL_ID`

---

## 4. Admin Dashboard (Staff Operations)

### 4.1 Dashboard Access

- **URL**: `/admin`
- **Login**: Username + password (JWT-based)
- **Default Admin**: Username "admin", password set via `ADMIN_PASSWORD` environment variable

### 4.2 Staff Roles (RBAC)

| Role | Access Level |
|:---|:---|
| **Super Admin** | Full access: all tabs + Users + Audit Logs + Branches + Billing |
| **Admin** | All operational tabs + Audit Logs |
| **Doctor** | Leads (read-only), Reviews, Follow-ups, Analytics |
| **Sales** | Leads, Appointments, Analytics, Content |
| **Marketing** | Leads, Appointments, Analytics, Content |
| **Technician** | Appointments, Parcels |
| **Finance** | Analytics, Leads (read-only) |
| **Support** | Leads, Notifications, Follow-ups |

### 4.3 Admin Tabs & Features

The admin dashboard is organized into 6 groups with 15+ tabs:

**OVERVIEW**
- **Dashboard**: Key metrics at a glance — total leads, pending appointments, conversion rates
- **Action Required Alerts**: Clickable banner showing new leads, overdue follow-ups, pending reviews

**CRM (Customer Relationship Management)**
- **Leads Management**: Full lead lifecycle tracking (new, contacted, scheduled, completed, converted, lost). Features include:
  - Search and filter by status, source, branch, date range
  - Bulk status updates (select multiple, update at once, max 100)
  - CSV export with filters
  - Soft delete with confirmation dialog
  - Expandable patient timeline showing chronological history
- **Appointments**: Schedule and manage home visits, clinic visits, and video calls. Assign technicians, track status.
- **Follow-ups**: Schedule check-ins, treatment reviews, and callbacks. Track completion status.

**PATIENT CARE**
- **Doctor Reviews**: Medical evaluations with diagnosis, prescription, and treatment plan assignment. PDF export with clinic branding.
- **Parcels/Delivery**: Track treatment kit shipments with courier names and tracking numbers.
- **Notifications**: View and create patient notifications (email/SMS templates).

**INSIGHTS**
- **Analytics**: Interactive charts (Recharts) showing:
  - Lead trends over time (area chart)
  - Source distribution (pie chart)
  - Status breakdown (bar chart)
  - Date range filtering
  - Branch-level filtering

**CONTENT**
- **Testimonials**: CRUD management for patient testimonials (supports video URLs)
- **Articles**: Blog/knowledge hub content management with slug-based URLs
- **Treatment Plans**: Define and manage treatment packages with pricing, duration, and features

**SYSTEM**
- **User Management** (Super Admin): Create and edit staff accounts. Assign roles and branches. Change passwords.
- **Branch Management** (Super Admin): Create, view, and update clinic locations (city, state, address, contact info)
- **Audit Logs** (Super Admin/Admin): Complete audit trail filterable by action, table, username, and date range. Expandable rows show JSON diff of before/after values.
- **Contact Submissions**: View all contact form submissions from the website
- **Billing** (Super Admin): Subscription plan comparison, usage metrics, Stripe integration

### 4.4 Pre-Seeded Staff Accounts

| Username | Role | Password |
|:---|:---|:---|
| admin | Super Admin | Set via ADMIN_PASSWORD env var |
| dr.ritesh | Doctor | Doctor@123 |
| dr.priyanka | Doctor | Doctor@123 |
| sales.ravi | Sales | Sales@123 |
| tech.sonu | Technician | Technician@123 |
| support.anjali | Support | Support@123 |
| marketing.neha | Marketing | Marketing@123 |

---

## 5. Complete API Reference

### 5.1 Public APIs (No Authentication Required)

| Method | Endpoint | Purpose | Rate Limit |
|:---|:---|:---|:---|
| GET | `/health` | Health check with DB connectivity | - |
| POST | `/api/leads` | Submit patient assessment | 5/15min |
| GET | `/api/testimonials` | List testimonials | 100/15min |
| GET | `/api/articles` | List published articles | 100/15min |
| GET | `/api/articles/:slug` | Get article by URL slug | 100/15min |
| GET | `/api/faqs` | List FAQs | 100/15min |
| GET | `/api/products` | List shop products | 100/15min |
| GET | `/api/treatment-plans` | List treatment plans | 100/15min |
| POST | `/api/contact` | Submit contact form | 5/15min |

### 5.2 Admin APIs (JWT Required)

| Method | Endpoint | Purpose |
|:---|:---|:---|
| POST | `/api/admin/login` | Authenticate (returns JWT) |
| POST | `/api/admin/refresh` | Refresh access token |
| POST | `/api/admin/logout` | Revoke token (DB-backed) |
| GET | `/api/admin/me` | Current user info |
| GET | `/api/admin/stats` | Dashboard statistics |
| GET | `/api/admin/action-counts` | Pending action counts |
| GET | `/api/admin/analytics` | Detailed analytics (filterable) |
| GET | `/api/admin/leads` | List leads (paginated, filterable) |
| GET | `/api/admin/leads/export` | Export leads as CSV |
| PATCH | `/api/admin/leads/bulk` | Bulk update lead statuses |
| PATCH | `/api/admin/leads/:id` | Update lead details |
| DELETE | `/api/admin/leads/:id` | Soft-delete lead |
| GET/POST | `/api/admin/appointments` | List/create appointments |
| PATCH | `/api/admin/appointments/:id` | Update appointment |
| GET/POST | `/api/admin/reviews` | List/create doctor reviews |
| PATCH | `/api/admin/reviews/:id` | Update review |
| GET/POST | `/api/admin/parcels` | List/create parcels |
| PATCH | `/api/admin/parcels/:id` | Update parcel status |
| GET/POST | `/api/admin/notifications` | List/create notifications |
| GET/POST | `/api/admin/follow-ups` | List/create follow-ups |
| PATCH | `/api/admin/follow-ups/:id` | Update follow-up |
| POST/PATCH/DELETE | `/api/admin/testimonials[/:id]` | CRUD testimonials |
| POST/PATCH/DELETE | `/api/admin/articles[/:id]` | CRUD articles |
| POST/PATCH | `/api/admin/treatment-plans[/:id]` | CRUD treatment plans |
| GET/POST/PATCH | `/api/admin/users[/:id]` | User management (Super Admin) |
| POST | `/api/admin/users/:id/change-password` | Change password |
| GET/POST/PATCH | `/api/admin/branches[/:id]` | Branch management (Super Admin) |
| GET | `/api/admin/audit-logs` | Audit log viewer |
| GET | `/api/admin/contact-submissions` | View contact submissions |

### 5.3 Patient APIs (OTP Token Required)

| Method | Endpoint | Purpose |
|:---|:---|:---|
| POST | `/api/patient/request-otp` | Request OTP (rate limited: 5/15min) |
| POST | `/api/patient/verify-otp` | Verify OTP, receive JWT |
| GET | `/api/patient/lookup` | Look up patient by phone |
| GET | `/api/patient/:leadId/appointments` | View appointments |
| GET | `/api/patient/:leadId/reviews` | View doctor reviews |
| GET | `/api/patient/:leadId/parcels` | View delivery parcels |
| GET | `/api/patient/:leadId/notifications` | View notifications |
| PATCH | `/api/patient/:leadId/notifications/:id/read` | Mark notification read |
| GET | `/api/patient/:leadId/follow-ups` | View follow-ups |
| POST | `/api/patient/:leadId/request-callback` | Request callback |
| POST | `/api/analyze-photo` | AI hair photo analysis (10/15min) |

### 5.4 Billing APIs (Super Admin)

| Method | Endpoint | Purpose |
|:---|:---|:---|
| GET | `/api/billing/plans` | List subscription plans |
| GET | `/api/billing/subscription` | Current tenant subscription |
| POST | `/api/billing/create-checkout` | Create Stripe checkout session |
| POST | `/api/billing/portal` | Create Stripe customer portal |
| POST | `/api/billing/webhook` | Stripe webhook handler |

### 5.5 AI Chat APIs (Authenticated)

| Method | Endpoint | Purpose |
|:---|:---|:---|
| GET | `/api/conversations` | List conversations |
| POST | `/api/conversations` | Start new conversation |
| GET | `/api/conversations/:id` | Get conversation details |
| DELETE | `/api/conversations/:id` | Delete conversation |
| POST | `/api/conversations/:id/messages` | Send message (streaming AI response) |

---

## 6. Database Architecture

### 6.1 All Tables (23 Total)

**Core Business Tables:**

| Table | Purpose | Key Fields |
|:---|:---|:---|
| `tenants` | Multi-tenant organizations | name, slug (unique), plan, isActive |
| `branches` | Clinic locations | name, city, state, address, phone, tenantId |
| `users` | Staff accounts | username (unique), password (bcrypt), role, branchId, tenantId |
| `leads` | Patient assessments | fullName, phone, email, hairCondition, severity, hairScore, status, consent, tenantId |
| `appointments` | Scheduled visits | leadId, type (home_visit/clinic_visit/video_call), scheduledDate, technicianName, status |
| `doctor_reviews` | Medical evaluations | leadId, doctorName, diagnosis, prescription, treatmentPlanId, reviewStatus |
| `treatment_plans` | Treatment packages | name, description, durationMonths, price, features[], recommendedFor |
| `parcels` | Delivery tracking | leadId, trackingNumber, courierName, deliveryStatus |
| `notifications` | Patient communications | leadId, type (email/sms), templateName, status, content, readAt |
| `follow_ups` | Follow-up tasks | leadId, scheduledDate, type (check_in/treatment_review/callback), status, completedAt |

**Content Tables:**

| Table | Purpose |
|:---|:---|
| `testimonials` | Patient testimonials (with video URL support, soft delete) |
| `articles` | Knowledge hub blog posts (unique slug, soft delete) |
| `faqs` | Frequently asked questions |
| `products` | Shop products (category, pricing, stock status) |
| `contact_submissions` | Contact form entries |

**Security & Infrastructure Tables:**

| Table | Purpose |
|:---|:---|
| `audit_logs` | Complete audit trail (who, what, when, before/after values, IP) |
| `revoked_tokens` | JWT blacklist (auto-cleaned hourly) |
| `otp_codes` | Phone verification codes (5-min expiry, max 3 attempts) |
| `login_lockouts` | Brute force protection (5 fails = 15-min lock) |

**Billing Tables:**

| Table | Purpose |
|:---|:---|
| `plans` | Subscription tiers (Starter/Professional/Enterprise) |
| `subscriptions` | Tenant subscriptions linked to Stripe |

**Chat Tables:**

| Table | Purpose |
|:---|:---|
| `conversations` | AI chat sessions |
| `messages` | Individual chat messages (role: user/assistant) |

### 6.2 Key Relationships

```
Tenants (1) ──── (Many) Branches
Tenants (1) ──── (Many) Users
Tenants (1) ──── (Many) Leads
Tenants (1) ──── (1)    Subscriptions

Branches (1) ──── (Many) Users
Branches (1) ──── (Many) Leads

Leads (1) ──── (Many) Appointments
Leads (1) ──── (Many) Doctor Reviews
Leads (1) ──── (Many) Parcels
Leads (1) ──── (Many) Notifications
Leads (1) ──── (Many) Follow-ups

Treatment Plans (1) ──── (Many) Doctor Reviews
```

### 6.3 Default Subscription Plans

| Plan | Price | Branches | Users | Features |
|:---|:---|:---|:---|:---|
| Starter | Rs 2,999/month | 1 | 5 | Basic CRM, Lead management, Appointment scheduling |
| Professional | Rs 7,999/month | 3 | 15 | Everything in Starter + Analytics, Multi-branch, Priority support |
| Enterprise | Rs 19,999/month | Unlimited | Unlimited | Everything + Custom integrations, Dedicated support |

### 6.4 Default Branches

| Branch | City | State |
|:---|:---|:---|
| Mumbai HQ | Mumbai | Maharashtra |
| Delhi NCR | Delhi | Delhi |
| Bangalore | Bangalore | Karnataka |

---

## 7. Security Architecture

### 7.1 Authentication

| Feature | Implementation |
|:---|:---|
| Admin Login | Username/password with JWT access tokens (24h) and refresh tokens (7d) |
| Patient Login | Phone-based OTP verification (6-digit, 5-min expiry, max 3 attempts) |
| Password Hashing | bcrypt with 12 salt rounds |
| Token Storage | JWT in client localStorage, revoked tokens tracked in database |
| Token Revocation | Database-backed blacklist (survives server restarts), hourly cleanup |
| Login Lockout | 5 failed attempts triggers 15-minute lockout (database-tracked) |

### 7.2 Authorization (RBAC)

8 distinct roles with granular tab-level and API-level access control. Every admin endpoint checks the user's role before allowing access.

### 7.3 Data Protection

| Protection | Details |
|:---|:---|
| Multi-Tenant Isolation | Every data query includes tenantId filter; no cross-tenant data leaks |
| IDOR Protection | Patient endpoints verify JWT leadId matches requested resource |
| XSS Sanitization | All user-submitted text fields sanitized before database storage |
| Input Validation | Zod schemas validate every API input; forbidden fields rejected on PATCH |
| PII Masking in Logs | Passwords, emails, phone numbers, and medical data redacted from logs |
| Soft Deletes | Leads, testimonials, and articles use soft delete (deletedAt column) |

### 7.4 Infrastructure Security

| Feature | Details |
|:---|:---|
| Helmet | Security headers (HSTS, X-Content-Type-Options, X-Frame-Options) |
| CORS | Configured with credentials support |
| Rate Limiting | 5 different rate limiters for different endpoint categories |
| Request Size Limits | 1MB max for JSON and URL-encoded bodies |
| Request Tracking | Every request gets a UUID (X-Request-Id header) |
| Audit Logging | Every create/update/delete action logged with before/after values, IP, and user |
| Graceful Shutdown | SIGTERM/SIGINT handlers close HTTP server and database connections |

### 7.5 Rate Limits Summary

| Endpoint Category | Limit |
|:---|:---|
| All API routes | 100 requests / 15 minutes |
| Admin login | 10 attempts / 15 minutes |
| Lead creation | 5 submissions / 15 minutes |
| Contact form | 5 submissions / 15 minutes |
| Photo analysis | 10 requests / 15 minutes |
| OTP requests | 5 requests / 15 minutes |

---

## 8. Third-Party Integrations

### 8.1 OpenAI (AI Features)

**Currently Active:**

| Feature | Model | Purpose |
|:---|:---|:---|
| Patient Chat Assistant | GPT-4o-mini | Streaming AI chatbot for patient queries about hair loss |
| Photo Analysis | GPT-4o-mini (vision) | AI-powered analysis of hair/scalp photos uploaded by patients |

**Available but Not Yet Enabled (modules present in codebase, routes not registered):**

| Feature | Model | Purpose |
|:---|:---|:---|
| Image Generation | gpt-image-1 | Generate clinical imagery |
| Voice Chat | gpt-audio | Voice-based patient interaction |

**Status**: Active features work via Replit AI integration (no separate API key needed). Image and voice modules exist in the codebase and can be enabled by registering their routes.

### 8.2 Stripe (Billing)

| Feature | Purpose |
|:---|:---|
| Checkout Sessions | Allow clinics to subscribe to plans |
| Customer Portal | Self-service subscription management |
| Webhooks | Auto-update subscription status on payment events |

**Status**: Requires `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` environment variables. Gracefully degrades (returns 503) when not configured.

### 8.3 Twilio (SMS)

| Feature | Purpose |
|:---|:---|
| OTP Delivery | Send 6-digit verification codes to patients |
| SMS Notifications | Appointment reminders and status updates |

**Status**: Requires `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER`. Falls back to console logging when not configured (useful for development).

### 8.4 SendGrid (Email)

| Email Type | Trigger | Status |
|:---|:---|:---|
| Assessment Confirmation | Patient submits hair assessment form | Active (triggered on lead creation) |
| Appointment Scheduled | Home visit or clinic visit booked | Template ready, manual trigger |
| Review Completed | Doctor finalizes diagnosis | Template ready, manual trigger |
| Treatment Shipped | Parcel dispatched | Template ready, manual trigger |
| New Lead Alert | Staff notified of new patient assessment | Active (triggered on lead creation) |

**Status**: Requires `SENDGRID_API_KEY`. Falls back to console logging when not configured. Assessment confirmation and new lead alerts are automatically triggered. Other email types have templates built and can be connected to additional workflow triggers.

---

## 9. Sample Data (Development/Demo)

The platform auto-seeds comprehensive sample data when fewer than 10 leads exist:

| Data Type | Count | Details |
|:---|:---|:---|
| Leads | 25 | Realistic Indian names, cities, hair conditions, various statuses |
| Appointments | 40+ | Home visits, clinic visits, video calls with technician names |
| Doctor Reviews | 11 | Diagnoses and prescriptions |
| Parcels | 11 | With tracking numbers and courier names |
| Follow-ups | 31 | Check-ins, treatment reviews, callbacks |
| Notifications | 51 | Email and SMS templates |
| Audit Logs | 50+ | Admin action tracking |
| Products | 10 | Across 6 categories (serum, shampoo, supplement, oil, treatment, kit) |

---

## 10. Performance & Optimization

| Optimization | Implementation |
|:---|:---|
| Code Splitting | React.lazy for all 20+ page routes with Suspense boundaries |
| Lazy Loading | Engagement sidebar, exit intent popup, and social proof bar loaded on demand |
| Image Format | All images in WebP format (88% size reduction from PNG/JPG) |
| Database Pooling | Max 20 connections, 30s idle timeout, 5s connection timeout |
| SQL Aggregation | Analytics computed at database level (no in-memory loops) |
| Pagination | All list endpoints paginated (max 100 per page, default 20) |
| Loading States | Skeleton placeholders throughout admin and content pages |
| Autoscale Deployment | Scales from zero to handle traffic spikes automatically |

---

## 11. Environment Variables Reference

### Required

| Variable | Purpose |
|:---|:---|
| `DATABASE_URL` | PostgreSQL connection string |
| `ADMIN_PASSWORD` | Initial super admin password |

### Optional (Feature Activation)

| Variable | Purpose | Default Behavior Without It |
|:---|:---|:---|
| `JWT_SECRET` | JWT signing secret | Auto-generated |
| `STRIPE_SECRET_KEY` | Stripe payments | Billing returns 503 |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhooks | Webhooks disabled |
| `TWILIO_ACCOUNT_SID` | Twilio SMS | OTP logged to console |
| `TWILIO_AUTH_TOKEN` | Twilio auth | OTP logged to console |
| `TWILIO_PHONE_NUMBER` | Twilio sender | OTP logged to console |
| `SENDGRID_API_KEY` | SendGrid emails | Emails logged to console |
| `EMAIL_FROM` | Sender email | noreply@rootahairclinic.com |
| `VITE_GTM_ID` | Google Tag Manager | No GTM tracking |
| `VITE_GA4_ID` | Google Analytics 4 | No GA tracking |
| `VITE_META_PIXEL_ID` | Meta/Facebook Pixel | No Meta tracking |
| `AI_CHAT_MODEL` | OpenAI model | gpt-4o-mini |

---

## 12. Deployment Architecture

```
                    User Browser
                         |
                    [Replit CDN]
                         |
              [Autoscale Load Balancer]
                    /         \
            [Instance 1]  [Instance 2]  ... (auto-scaled)
                    \         /
              [PostgreSQL Database]
                         |
    [Stripe] [Twilio] [SendGrid] [OpenAI]
```

- **Build**: `npm run build` (Vite bundles frontend, esbuild compiles server)
- **Start**: `npm run start` (Node.js serves both API and static frontend)
- **Health Check**: `GET /health` verifies database connectivity
- **Auto-scaling**: Scales from zero instances to handle demand, scales back down during quiet periods

---

## 13. What You Can Do Today

### Immediate (No Additional Setup)
1. Accept patient assessments and calculate Hair Health Scores
2. Manage leads through the complete lifecycle (new to converted)
3. Schedule and track appointments (home visits, clinic, video calls)
4. Create doctor reviews with diagnoses and prescriptions
5. Track treatment kit deliveries
6. Manage follow-ups and callbacks
7. Publish articles, testimonials, and FAQs
8. Manage products in the shop
9. Use AI chat assistant for patient queries
10. View analytics and export data as CSV
11. Manage staff accounts with role-based access

### With Twilio Configured
12. Send real OTP codes via SMS for patient login
13. Send appointment reminders via SMS

### With SendGrid Configured
14. Send assessment confirmation emails
15. Send appointment and review notification emails
16. Alert staff about new leads via email

### With Stripe Configured
17. Accept subscription payments from clinic tenants
18. Self-service billing portal for plan management
19. Automated subscription lifecycle management

### With Analytics IDs Configured
20. Google Tag Manager event tracking
21. Google Analytics 4 user behavior analysis
22. Meta/Facebook Pixel conversion tracking

---

## 14. Multi-Tenant Capability

The platform is built as a SaaS product, meaning multiple independent clinics can use the same instance with completely isolated data:

- Each tenant gets their own leads, appointments, staff, and content
- Tenant-specific billing via Stripe subscriptions
- Branch management within each tenant
- Default tenant "Roota Hair Clinic" (ID: 1) is pre-configured
- All JWT tokens include tenantId for automatic data scoping

---

---

## 15. Known Limitations & Future Improvements

### Current Limitations
- **Products & FAQs**: Currently read-only via public API. Admin CRUD for products and FAQs is not yet available in the dashboard (content must be managed via database or seed scripts).
- **User/Branch Deletion**: Users and branches can be created and updated but not deleted via the admin API.
- **Chat Conversations**: Chat is global (not scoped per tenant or user). Any authenticated user can access conversations by ID.
- **Image Generation & Voice Chat**: OpenAI modules for image generation and voice interaction exist in the codebase but their API routes are not currently registered/active.
- **Email Automation**: Only assessment confirmation and new lead alert emails are automatically triggered. Other email templates (appointment, review, shipping) are built but require manual integration with additional workflow triggers.

### Recommended Next Steps
1. Add admin CRUD routes for products and FAQs
2. Add tenant/user scoping to chat conversations
3. Enable image generation and voice chat routes if needed
4. Connect remaining email templates to appointment/review/parcel creation flows
5. Add user and branch deletion capability
6. Configure Stripe, Twilio, and SendGrid API keys for full feature activation
7. Set up Google Analytics, GTM, and Meta Pixel for marketing tracking

---

*This document covers the complete application as deployed. For technical implementation details, refer to the codebase documentation in the `/docs` directory.*

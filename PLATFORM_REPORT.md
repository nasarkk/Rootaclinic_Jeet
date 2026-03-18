# ROOTA HAIR CLINIC — PLATFORM AUDIT REPORT

**Document Type:** Product & Technical Audit Report (PRD/TRD Gap Analysis)
**Date:** March 2, 2026
**Platform:** Roota Hair Clinic CRM & Patient Management System
**Audit Scope:** Full-stack platform mapped against Health Card Management System PRD Specification

---

## TABLE OF CONTENTS

1. [Executive Summary](#1-executive-summary)
2. [Module-by-Module Audit](#2-module-by-module-audit)
3. [Database Schema Audit](#3-database-schema-audit)
4. [API Endpoint Audit](#4-api-endpoint-audit)
5. [UI/UX Pattern Audit](#5-uiux-pattern-audit)
6. [Security Audit](#6-security-audit)
7. [Overall Completion Scorecard](#7-overall-completion-scorecard)
8. [Priority Improvement Roadmap](#8-priority-improvement-roadmap)

---

## 1. EXECUTIVE SUMMARY

### What the Platform Is

Roota Hair Clinic is a full-stack web platform built to manage a hybrid hair restoration clinic — combining online lead generation and AI-powered hair assessments with offline at-home technician visits, doctor consultations, and treatment delivery. It serves as both a public-facing clinic website and an internal CRM/operations dashboard.

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript, Vite, Tailwind CSS, ShadCN UI, Framer Motion |
| Routing | Wouter (client), Express.js 5 (server) |
| State Management | TanStack Query v5 |
| Backend | Node.js 20, Express.js, TypeScript |
| Database | PostgreSQL with Drizzle ORM |
| AI | OpenAI integration (hair photo analysis, patient chat) |
| Auth | JWT + bcrypt + OTP (Twilio) + DB-backed token revocation |
| Billing | Stripe (checkout, portal, webhooks) |
| Email | SendGrid (simulated if no API key) |
| SMS | Twilio (simulated if no API key) |

### Current Maturity Level

**Overall: Early-Stage Product (MVP+)**

The platform has a solid foundation with working authentication, lead management, appointment scheduling, doctor reviews, and a patient dashboard. However, when mapped against the Health Card Management System PRD specification, significant modules are entirely absent (Health Cards, Corporate Clients, Document Management) and many existing features are partial implementations lacking depth.

### Key Strengths
- Multi-tenant architecture with tenant isolation at the query level
- Comprehensive audit logging (who, what, when, before/after values, IP)
- 8-role RBAC system with per-role tab access filtering
- AI-powered hair photo analysis (OpenAI integration)
- Full patient lifecycle tracking (Lead → Appointment → Review → Parcel → Follow-up)
- DB-backed security (token revocation, login lockouts, OTP tracking)
- 20+ public-facing pages with SEO optimization
- Automated notification triggers at each lifecycle stage

### Key Weaknesses
- No Health Card management system whatsoever
- No corporate client module
- No document/file upload system for medical records
- No forgot password flow for admin users
- No device tracking or session management UI
- Notifications are stored in DB but external delivery (SMS/Email/WhatsApp) requires API keys and has no delivery status tracking
- No revenue analytics or financial reporting
- No patient self-service (patients cannot edit their profile, book appointments, or upload documents)
- Single monolithic admin.tsx file (~4,200 lines) — significant technical debt
- No automated testing of any kind

---

## 2. MODULE-BY-MODULE AUDIT

### MODULE 1 — AUTHENTICATION SYSTEM

**PRD Requirement:** Signup, Login, Forgot Password, OTP verification, Session tracking, Device tracking, Last login logs, Force logout, JWT + refresh tokens, Password hashing (bcrypt), Brute force protection, Rate limiting

| Feature | Status | Details |
|---------|--------|---------|
| Signup (Admin) | PARTIAL | Super-admins can create staff users via `POST /api/admin/users`. No public signup page. |
| Signup (Patient) | PARTIAL | Patients "register" by submitting the assessment form (`POST /api/leads`). No dedicated signup flow. |
| Login (Admin) | DONE | Username/password login via `POST /api/admin/login` with JWT issuance. |
| Login (Patient) | DONE | Passwordless OTP-based login via phone number. |
| Forgot Password | NOT DONE | No forgot password or reset password flow exists for any user type. Admin password can only be changed by another admin. |
| OTP Verification | DONE | 6-digit OTP with 5-minute expiry, max 3 verification attempts, rate limited to 5 requests/15min. Uses `otp_codes` table. |
| Session Tracking | PARTIAL | JWT tokens carry userId, username, role, tenantId. No session table, no concurrent session management, no "active sessions" view. |
| Device Tracking | NOT DONE | No device fingerprinting, no device ID storage, no "trusted devices" feature. |
| Last Login Logs | NOT DONE | No `lastLoginAt` field on users or leads table. Login events are recorded in audit_logs but not surfaced in the UI as "last login." |
| Force Logout | DONE | Token revocation via `revoked_tokens` table. Admin logout revokes the token. `requireAuth` middleware checks revocation on every request. |
| JWT + Refresh Tokens | DONE | Access token (24h default expiry, configurable via JWT_EXPIRY env var) + refresh token (24h default). Refresh endpoint at `POST /api/admin/refresh`. Note: both use the same expiry — refresh token should ideally have a longer lifespan (e.g., 7 days). |
| Password Hashing (bcrypt) | DONE | bcrypt with 12 salt rounds. |
| Brute Force Protection | DONE | `login_lockouts` table — 5 failed attempts = 15-minute lockout. DB-backed (survives server restarts). |
| Rate Limiting | DONE | Global: 100/15min. Login: 10/15min. Lead creation: 5/15min. Contact: 5/15min. Photo analysis: 10/15min. OTP: 5/15min. |

**Module Score: 8/12 features implemented (67%)**

**Missing Items to Build:**
- Forgot Password flow (email-based reset link)
- Device tracking table and UI
- Last login timestamp on user records
- Session management UI (view/revoke active sessions)

---

### MODULE 2 — USER PROFILE MANAGEMENT

**PRD Requirement:** Editable fields (name, photo, phone, email, address, DOB, gender, emergency contact, medical notes, allergies, blood group) + Actions (edit profile, upload document, change password, deactivate, delete, download PDF)

#### Profile Fields

| Field | Status | Location |
|-------|--------|----------|
| Name | DONE | `leads.fullName` |
| Profile Photo | NOT DONE | No `profilePhotoUrl` field. `photoAnalysis` stores AI results but is not a profile image. |
| Phone | DONE | `leads.phone` |
| Email | DONE | `leads.email` |
| Address | DONE | `leads.address`, `leads.city`, `leads.state`, `leads.pincode` |
| DOB | NOT DONE | Only `leads.age` (integer) exists. No date of birth field. |
| Gender | DONE | `leads.gender` |
| Emergency Contact | NOT DONE | No field exists. |
| Medical Notes | DONE | `leads.medicalHistory`, `leads.currentTreatments`, `leads.notes` |
| Allergies | NOT DONE | No dedicated field. Could be entered in freeform `medicalHistory` but not structured. |
| Blood Group | NOT DONE | No field exists. |

**Fields Score: 6/11 fields exist (55%)**

#### Profile Actions

| Action | Status | Details |
|--------|--------|---------|
| Edit Profile (Admin) | DONE | Admin can update lead fields via `PATCH /api/admin/leads/:id`. |
| Edit Profile (Patient) | NOT DONE | Patients cannot edit their own profile from the dashboard. Read-only access only. |
| Upload Document | NOT DONE | No document upload system exists. Only AI photo analysis (base64 in request body). |
| Change Password (Admin) | DONE | `POST /api/admin/users/:id/change-password` — requires super_admin role. |
| Change Password (Patient) | N/A | Patients use OTP login (passwordless), so no password to change. |
| Deactivate Account | PARTIAL | Admin can set `isActive: false` on user records. No patient self-service deactivation. |
| Delete Account | PARTIAL | Leads have soft-delete via `DELETE /api/admin/leads/:id` (sets `deletedAt`). No patient self-deletion. No hard delete. |
| Download Profile PDF | NOT DONE | No PDF generation for patient profiles. Doctor reviews can be printed (HTML-based), and leads can be exported as CSV, but no individual profile PDF download. |

**Actions Score: 3/7 actions fully working (43%)**

**Module Score: 9/18 items implemented (50%)**

**Missing Items to Build:**
- Profile photo upload and storage
- DOB field (replace `age` with proper date)
- Emergency contact field
- Allergies field (structured, not freeform)
- Blood group field
- Patient self-service profile editing
- Document upload system (PDF, images)
- Profile PDF download/export
- Patient self-service account deactivation

---

### MODULE 3 — HEALTH CARD MANAGEMENT

**PRD Requirement:** Card ID, issue date, expiry date, status, QR code, subscription plan, benefits list, assigned branch, activation history + Actions (create, renew, upgrade, suspend, cancel, reissue)

| Feature | Status | Details |
|---------|--------|---------|
| Health Cards Table | NOT DONE | No `health_cards` table exists in the schema. |
| Card ID Generation | NOT DONE | No card ID system. |
| Issue/Expiry Dates | NOT DONE | No date tracking for cards. |
| Card Status Management | NOT DONE | No status lifecycle. |
| QR Code Generation | NOT DONE | No QR code library imported or used. |
| Subscription Plan Linking | NOT DONE | Treatment plans exist but are not linked to health cards. |
| Benefits List | NOT DONE | Treatment plans have a `features` array but no card-level benefits. |
| Assigned Branch | NOT DONE | No card-branch association. |
| Activation History | NOT DONE | No history tracking. |
| Create Card | NOT DONE | — |
| Renew Card | NOT DONE | — |
| Upgrade Plan | NOT DONE | — |
| Suspend Card | NOT DONE | — |
| Cancel Card | NOT DONE | — |
| Reissue Card | NOT DONE | — |

**Module Score: 0/15 features implemented (0%)**

**This entire module needs to be built from scratch.** It requires:
- New `health_cards` database table with all attributes
- QR code generation library (e.g., `qrcode` npm package)
- Full CRUD API endpoints
- Admin UI for card management
- Patient UI for viewing their card
- Card activation/deactivation workflow
- Card-to-plan linking logic

---

### MODULE 4 — PATIENT MEDICAL RECORDS

**PRD Requirement:** Prescriptions, reports, visit notes, diagnosis, uploaded files + Must support: multiple visits, timeline view, PDF upload, doctor signature

| Feature | Status | Details |
|---------|--------|---------|
| Prescriptions | PARTIAL | Stored as freeform text in `doctor_reviews.prescription`. No structured prescription format (drug name, dosage, frequency, duration). |
| Reports | PARTIAL | Doctor reviews serve as "reports" but have no report number, category, or attachment system. |
| Visit Notes | PARTIAL | `appointments.notes` field exists for visit notes. Freeform text only. |
| Diagnosis | DONE | `doctor_reviews.diagnosis` field — freeform text. |
| Uploaded Files | NOT DONE | No file upload system. No `documents` table. No S3/storage integration. |
| Multiple Visits | DONE | Multiple appointments and reviews can exist per lead. Each is a separate record with `leadId` FK. |
| Timeline View | DONE | `PatientTimeline` component in admin.tsx aggregates appointments, reviews, parcels, notifications, and follow-ups into a chronological timeline. |
| PDF Upload | NOT DONE | No PDF upload capability. Doctor reviews can be printed to browser (HTML-based `printDoctorReview` function), but cannot upload external PDFs. |
| Doctor Signature | PLACEHOLDER | Printed review includes a visual "Doctor's Signature" line with the doctor's name, but there is no digital signature capture (no drawing pad, no e-signature). |

**Module Score: 4/9 features implemented or partially working (44%)**

**Missing Items to Build:**
- Structured prescription format (drug name, dosage, frequency, duration, refills)
- `documents` table for file storage
- File upload API (PDF, images) with S3 or equivalent storage
- Medical report numbering and categorization
- Digital signature capture for doctors
- Patient access to download their medical records
- Lab report integration

---

### MODULE 5 — APPOINTMENT SYSTEM

**PRD Requirement:** Book, reschedule, cancel, assign doctor, auto reminders, attendance marking, queue view

| Feature | Status | Details |
|---------|--------|---------|
| Book Appointment | DONE | `POST /api/admin/appointments` — supports Home Visit and Clinic Visit types. `CreateAppointmentDialog` in admin UI with lead selection, date/time, technician, branch. |
| Reschedule | PARTIAL | `PATCH /api/admin/appointments/:id` allows updating `scheduledDate` and `scheduledTime`. However, there is no dedicated "Reschedule" button in the UI — admin must know to edit the date fields. No reschedule reason tracking. |
| Cancel | DONE | Status can be set to `cancelled` via the status dropdown. |
| Assign Doctor | PARTIAL | Appointments are assigned to a **technician** (for home visits). Doctor assignment happens separately during the Doctor Review creation phase. No doctor assignment on the appointment itself. |
| Auto Reminders | PARTIAL | Notifications are created automatically when appointments are scheduled and completed (via `createAutoNotification`). However, there are no **time-based reminders** (e.g., "Your appointment is tomorrow" SMS sent 24h before). Reminders require a scheduled job/cron which does not exist. |
| Attendance Marking | PARTIAL | Setting status to `completed` serves as attendance confirmation. No explicit check-in/check-out system, no timestamp of actual arrival. |
| Queue View | PARTIAL | The `AppointmentsTab` lists all appointments with status, date, time, and branch. It auto-refreshes every 30 seconds. However, it is not a real-time "queue" — there is no ordering by time, no "next patient" indicator, no wait-time estimation. |
| Patient Self-Booking | NOT DONE | Patients cannot book appointments themselves. Only admin/staff can create appointments. The assessment form captures preferred date/time but does not create an appointment directly. |

**Module Score: 4/7 features fully working, 3 partial (57% — with partials counted as half: 79%)**

**Missing Items to Build:**
- Dedicated reschedule UI with reason tracking
- Doctor assignment directly on appointments
- Time-based auto reminders (cron job sending SMS/email 24h before)
- Real-time queue view with ordering and wait times
- Patient self-service appointment booking
- Appointment calendar view (not just list)
- Check-in/check-out timestamps
- Recurring appointment support

---

### MODULE 6 — ADMIN DASHBOARD

**PRD Requirement:** Widgets (total patients, active cards, expiring cards, revenue, daily visits, branch performance) + Charts (monthly growth, conversion funnel, renewals)

#### Dashboard Widgets

| Widget | Status | Details |
|--------|--------|---------|
| Total Patients | DONE | "Total Leads" KPI card on Dashboard Overview. |
| Active Cards | NOT DONE | No health card system exists. |
| Expiring Cards | NOT DONE | No health card system exists. |
| Revenue | NOT DONE | No revenue tracking or financial data displayed. Stripe integration exists but no revenue dashboard. |
| Daily Visits | DONE | "New Today" KPI card shows leads created today. |
| Branch Performance | PARTIAL | Global branch filter exists — analytics can be filtered by branch. But there is no comparative "Branch vs Branch" performance view. |

**Widgets Score: 2/6 widgets (33%)**

#### Dashboard Charts

| Chart | Status | Details |
|-------|--------|---------|
| Monthly Growth | PARTIAL | "Lead Volume (Last 30 Days)" area chart exists in Analytics tab. But it is daily granularity for 30 days — not true monthly growth over months/years. |
| Conversion Funnel | DONE | Visual funnel in Analytics tab: New → Contacted → Scheduled → Completed with counts. |
| Renewals | NOT DONE | No renewal tracking chart. No subscription renewal analytics. |

**Charts Score: 1/3 charts (33%)**

#### Additional Dashboard Features (Implemented but not in PRD)

- Action alerts (new leads, overdue follow-ups, pending reviews) with badge counts
- Recent activity feed (last 5 audit log entries)
- Quick action buttons (View Leads, Appointments, Reviews)
- Lead source breakdown (pie chart)
- Hair score distribution chart
- WordPress-style sidebar navigation with 6 grouped sections

**Module Score: 3/9 required items (33%)**

**Missing Items to Build:**
- Revenue dashboard with daily/weekly/monthly totals
- Health card status widgets (requires Module 3 first)
- Branch comparison analytics
- Monthly/quarterly growth trends (not just 30-day)
- Renewal tracking and forecasting
- Financial reporting (invoices, payments, outstanding)

---

### MODULE 7 — NOTIFICATION SYSTEM

**PRD Requirement:** Types (SMS, Email, WhatsApp, In-app) + Triggers (card expiry, appointment reminder, report upload, payment confirmation)

#### Notification Types

| Type | Status | Details |
|------|--------|---------|
| SMS | PARTIAL | Twilio integration exists in `server/sms.ts`. Used for OTP delivery. If `TWILIO_ACCOUNT_SID` is not set, falls back to console log simulation. General SMS notifications to patients are not sent — only OTP. |
| Email | PARTIAL | SendGrid integration exists in `server/email.ts`. Templates defined for assessment confirmation, appointment scheduled, review ready, treatment shipped. If `SENDGRID_API_KEY` is not set, falls back to console log simulation. |
| WhatsApp | NOT DONE | "whatsapp" is a valid type in the notification schema, but there is no WhatsApp Business API integration. No message sending logic. |
| In-App | DONE | Notifications stored in `notifications` table with `readAt` tracking. Patient dashboard displays notifications and supports mark-as-read. |
| Push Notifications | NOT DONE | "push" is listed in schema but no push notification service (FCM/APNs) is integrated. |

**Types Score: 2/4 types working (50%)**

#### Notification Triggers

| Trigger | Status | Details |
|---------|--------|---------|
| Card Expiry | NOT DONE | No health card system exists. |
| Appointment Reminder | PARTIAL | Notification created when appointment is **scheduled** and **completed**. But no **advance reminder** (e.g., "appointment tomorrow" 24h before). No cron job for scheduled reminders. |
| Report Upload | DONE | Notification created when doctor review status changes to "completed" — `createAutoNotification(leadId, "review_completed", ...)`. |
| Payment Confirmation | NOT DONE | Stripe webhook handles `checkout.session.completed` but does not create an in-app notification for the user. |
| Welcome (Not in PRD) | DONE | Notification created on lead submission. |
| Parcel Shipped (Not in PRD) | DONE | Notification created when parcel status changes to "shipped" or "delivered". |
| Follow-up Scheduled (Not in PRD) | DONE | Notification created when a follow-up is created. |
| Callback Request (Not in PRD) | DONE | Notification created when patient requests a callback. |

**Triggers Score: 2/4 required triggers (50%)**

#### Delivery Status Tracking

| Feature | Status |
|---------|--------|
| Delivery confirmation | NOT DONE — status is set to "sent" immediately after DB insert, not after actual delivery |
| Bounce handling | NOT DONE |
| Read receipts (external) | NOT DONE — only in-app `readAt` exists |
| Retry logic | NOT DONE |
| Delivery logs | NOT DONE |

**Module Score: 4/8 required items (50%)**

**Missing Items to Build:**
- WhatsApp Business API integration
- Push notification service (FCM)
- Scheduled reminder cron job (24h before appointment)
- Payment confirmation notifications
- Delivery status tracking (actual send confirmation from provider)
- Retry logic for failed deliveries
- Notification preferences (patient opt-in/opt-out)
- Notification templates management in admin

---

### MODULE 8 — STAFF MANAGEMENT

**PRD Requirement:** Add staff, assign role, assign branch, track activity, disable access

| Feature | Status | Details |
|---------|--------|---------|
| Add Staff | DONE | `POST /api/admin/users` — requires super_admin role. UI dialog with username, password (min 8 chars), role selection. |
| Assign Role | DONE | Role selection during creation and editable after. 8 roles: super_admin, admin, doctor, sales, marketing, technician, finance, support. |
| Assign Branch | DONE | Branch dropdown in create/edit user dialog. Users can be assigned to a specific branch. |
| Track Activity | DONE | `AuditLogsTab` provides detailed activity tracking filterable by username, action, table, and date range. Shows JSON diffs of changes. |
| Disable Access | DONE | `PATCH /api/admin/users/:id` supports `isActive` field. Setting to `false` effectively disables the account. |
| Edit Staff | DONE | Pencil icon in users table opens edit dialog for role and branch changes. |
| Delete Staff | NOT DONE | No delete button or API endpoint for removing users. Deactivation is the intended approach. |
| Password Reset (by Admin) | DONE | Lock icon in users table allows admin to reset any staff member's password. |
| Staff Profile (Self-Service) | NOT DONE | Staff cannot edit their own profile, change their own password, or update their details. All changes require a super_admin. |

**Module Score: 7/9 features (78%)**

**Missing Items to Build:**
- Staff self-service profile editing
- Staff self-service password change
- User deletion (or permanent archive)
- Staff scheduling/shift management
- Staff performance metrics

---

### MODULE 9 — CORPORATE CLIENT MODULE

**PRD Requirement:** Onboard employees, bulk upload, manage cards, download reports

| Feature | Status | Details |
|---------|--------|---------|
| Corporate Client Entity | NOT DONE | No corporate client table, model, or concept in the system. Multi-tenant architecture exists but serves clinic owners, not B2B corporate clients. |
| Employee Onboarding | NOT DONE | — |
| Bulk Upload | NOT DONE | Bulk status update exists for leads, but no bulk CSV import of employees/patients. |
| Manage Cards | NOT DONE | No health card system. |
| Download Reports | NOT DONE | CSV export exists for leads but not corporate-specific reports. |

**Module Score: 0/5 features (0%)**

**This entire module needs to be built from scratch.** Requires:
- `corporate_clients` table
- `corporate_employees` table linking employees to companies
- Bulk CSV import endpoint
- Corporate admin portal (separate from clinic admin)
- Corporate billing and reporting
- Employee health card management

---

### MODULE 10 — PAYMENT & SUBSCRIPTIONS

**PRD Requirement:** Plan purchase, renew, upgrade, invoices, refunds, payment logs

| Feature | Status | Details |
|---------|--------|---------|
| Plan Purchase | PARTIAL | Stripe Checkout integration exists (`POST /api/billing/create-checkout`). Creates a Stripe session for plan purchase. However, this is for **SaaS platform subscriptions** (clinic owner buying software), NOT for patients buying treatment plans. Patient payment is not handled online. |
| Renew | PARTIAL | Stripe Customer Portal (`POST /api/billing/portal`) handles subscription renewal. But only for platform subscriptions, not patient treatment plans. |
| Upgrade | PARTIAL | Stripe Customer Portal supports plan upgrades. Same limitation — platform only. |
| Invoices | PARTIAL | Stripe generates invoices automatically. Accessible via Customer Portal. No in-app invoice viewing or generation. |
| Refunds | NOT DONE | No refund logic in the application. Would need to be handled manually through Stripe Dashboard. |
| Payment Logs | PARTIAL | Audit logs record `create_checkout` actions. Stripe webhooks log events to console. But there is no dedicated `payments` table or payment history view in the admin dashboard. |
| Patient Treatment Payments | NOT DONE | Treatment plans have prices defined but there is no online payment flow for patients. No patient-facing payment page, no EMI/installment tracking, no payment reminders. |

#### Stripe Configuration Status

| Component | Status |
|-----------|--------|
| Stripe Library | INSTALLED | 
| Checkout Flow | CODE COMPLETE — requires `STRIPE_SECRET_KEY` env var |
| Webhook Handling | CODE COMPLETE — requires `STRIPE_WEBHOOK_SECRET` env var |
| Customer Portal | CODE COMPLETE — requires Stripe configuration |
| Plan Price IDs | SEEDED — but need real Stripe Price IDs from Stripe Dashboard |
| Billing Tab UI | DONE — shows plans, usage, upgrade buttons |

**Module Score: 3/6 features partial (25% effective)**

**Missing Items to Build:**
- Patient-facing payment system (for treatment plans)
- EMI/installment tracking
- In-app invoice viewing
- Refund processing
- Dedicated `payments` table with full transaction history
- Payment reminders and overdue alerts
- Revenue dashboard integration
- Payment gateway for Indian payments (Razorpay might be more appropriate than Stripe for INR)

---

## 3. DATABASE SCHEMA AUDIT

### Existing Tables (22 tables)

| Table | Purpose | Status |
|-------|---------|--------|
| `tenants` | Multi-tenant isolation | DONE |
| `branches` | Clinic branch locations | DONE |
| `users` | Staff/admin accounts | DONE (minimal fields) |
| `leads` | Patient/lead records | DONE |
| `appointments` | Scheduled visits | DONE |
| `doctor_reviews` | Medical reviews/diagnosis | DONE |
| `treatment_plans` | Treatment plan catalog | DONE |
| `parcels` | Treatment delivery tracking | DONE |
| `notifications` | Patient/system notifications | DONE |
| `follow_ups` | Follow-up scheduling | DONE |
| `testimonials` | Patient testimonials | DONE |
| `articles` | Knowledge hub content | DONE |
| `faqs` | Frequently asked questions | DONE |
| `products` | Shop products | DONE |
| `contact_submissions` | Contact form entries | DONE |
| `audit_logs` | System activity tracking | DONE |
| `subscriptions` | SaaS billing | DONE |
| `plans` | SaaS plan catalog | DONE |
| `revoked_tokens` | Token blacklisting | DONE |
| `otp_codes` | OTP verification | DONE |
| `login_lockouts` | Brute force prevention | DONE |
| `conversations` / `messages` | AI chat system | DONE |

### Missing Tables (Required by PRD)

| Table | Purpose | Priority |
|-------|---------|----------|
| `health_cards` | Health card issuance and tracking | CRITICAL |
| `documents` | File/document uploads (PDFs, images) | CRITICAL |
| `roles` / `permissions` | Granular RBAC permission matrix | HIGH |
| `corporate_clients` | Corporate B2B clients | HIGH |
| `corporate_employees` | Employees linked to corporate clients | HIGH |
| `payments` | Transaction history and payment tracking | HIGH |
| `prescriptions` | Structured prescription records | MEDIUM |
| `devices` | Device tracking for sessions | MEDIUM |
| `sessions` | Active session management | MEDIUM |
| `card_activation_history` | Health card lifecycle events | MEDIUM |
| `refunds` | Refund processing records | LOW |

### Existing Constraints & Indexes

**Foreign Keys (implemented):**
- appointments → leads (CASCADE)
- doctor_reviews → leads (CASCADE)
- doctor_reviews → treatment_plans (SET NULL)
- parcels → leads (CASCADE)
- notifications → leads (CASCADE)
- follow_ups → leads (CASCADE)
- All data tables → tenants (SET NULL)
- users → branches (SET NULL)
- subscriptions → tenants (CASCADE)

**Indexes (implemented):**
- leads: phone (unique per tenant), status, source, created_at, email, tenant_id
- appointments: lead_id, status
- doctor_reviews: lead_id, status
- parcels: lead_id
- audit_logs: user_id, table_name, created_at, tenant_id
- revoked_tokens: token
- otp_codes: phone

**Soft Delete (implemented):**
- leads: `deletedAt`
- testimonials: `deletedAt`
- articles: `deletedAt`

**Missing Constraints:**
- No soft delete on appointments, doctor_reviews, parcels, follow_ups, users
- No unique constraint on users.email (email field doesn't even exist on users table)
- No unique constraint on appointments preventing double-booking (same lead, same date/time)
- No foreign key from appointments → users (for technician assignment)

---

## 4. API ENDPOINT AUDIT

### Public Endpoints

| Endpoint | Pagination | Filters | Search | Sorting | Status |
|----------|-----------|---------|--------|---------|--------|
| `POST /api/leads` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/testimonials` | No | `featured` | No | No | PARTIAL |
| `GET /api/articles` | No | `category` | No | No | PARTIAL |
| `GET /api/articles/:slug` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/faqs` | No | `category` | No | No | PARTIAL |
| `GET /api/products` | No | `category` | No | No | PARTIAL |
| `POST /api/contact` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/treatment-plans` | No | No | No | No | PARTIAL |

**PRD Requirement:** All endpoints must support pagination, filters, search, sorting.
**Reality:** Most public endpoints return all records with optional single-field filtering. No pagination, search, or sorting on public endpoints.

### Patient Endpoints

| Endpoint | Pagination | Filters | Search | Sorting | Status |
|----------|-----------|---------|--------|---------|--------|
| `POST /api/patient/request-otp` | N/A | N/A | N/A | N/A | DONE |
| `POST /api/patient/verify-otp` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/patient/lookup` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/patient/:id/appointments` | No | No | No | No | PARTIAL |
| `GET /api/patient/:id/reviews` | No | No | No | No | PARTIAL |
| `GET /api/patient/:id/parcels` | No | No | No | No | PARTIAL |
| `GET /api/patient/:id/notifications` | No | No | No | No | PARTIAL |
| `PATCH /api/patient/:id/notifications/:nid/read` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/patient/:id/follow-ups` | No | No | No | No | PARTIAL |
| `POST /api/patient/:id/request-callback` | N/A | N/A | N/A | N/A | DONE |
| `POST /api/analyze-photo` | N/A | N/A | N/A | N/A | DONE |

**Missing Patient Endpoints:**
- `PATCH /api/patient/:id/profile` — Edit own profile
- `POST /api/patient/:id/documents` — Upload documents
- `GET /api/patient/:id/health-card` — View health card
- `POST /api/patient/:id/appointments` — Self-book appointment

### Admin Endpoints

| Endpoint | Pagination | Filters | Search | Sorting | Status |
|----------|-----------|---------|--------|---------|--------|
| `POST /api/admin/login` | N/A | N/A | N/A | N/A | DONE |
| `POST /api/admin/refresh` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/admin/stats` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/admin/action-counts` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/admin/leads` | Yes (20/page) | status, branchId | search (name/phone/email) | No | MOSTLY DONE |
| `PATCH /api/admin/leads/:id` | N/A | N/A | N/A | N/A | DONE |
| `PATCH /api/admin/leads/bulk` | N/A | N/A | N/A | N/A | DONE |
| `DELETE /api/admin/leads/:id` | N/A | N/A | N/A | N/A | DONE (soft) |
| `GET /api/admin/leads/export` | N/A | Same as list | Same as list | N/A | DONE |
| `GET /api/admin/appointments` | No | branchId | No | No | PARTIAL |
| `POST /api/admin/appointments` | N/A | N/A | N/A | N/A | DONE |
| `PATCH /api/admin/appointments/:id` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/admin/reviews` | No | No | No | No | PARTIAL |
| `POST /api/admin/reviews` | N/A | N/A | N/A | N/A | DONE |
| `PATCH /api/admin/reviews/:id` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/admin/parcels` | No | No | No | No | PARTIAL |
| `POST /api/admin/parcels` | N/A | N/A | N/A | N/A | DONE |
| `PATCH /api/admin/parcels/:id` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/admin/notifications` | No | No | No | No | PARTIAL |
| `POST /api/admin/notifications` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/admin/follow-ups` | No | No | No | No | PARTIAL |
| `POST /api/admin/follow-ups` | N/A | N/A | N/A | N/A | DONE |
| `PATCH /api/admin/follow-ups/:id` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/admin/analytics` | N/A | dateRange, branchId | N/A | N/A | DONE |
| `GET /api/admin/audit-logs` | Yes | action, table, username, dateRange | No | No | MOSTLY DONE |
| `GET /api/admin/users` | No | No | No | No | PARTIAL |
| `POST /api/admin/users` | N/A | N/A | N/A | N/A | DONE |
| `PATCH /api/admin/users/:id` | N/A | N/A | N/A | N/A | DONE |
| `POST /api/admin/users/:id/change-password` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/admin/branches` | No | No | No | No | PARTIAL |
| `POST /api/admin/branches` | N/A | N/A | N/A | N/A | DONE |
| `PATCH /api/admin/branches/:id` | N/A | N/A | N/A | N/A | DONE |
| `GET /api/admin/contact-submissions` | No | No | No | No | PARTIAL |

**Key Finding:** Only `GET /api/admin/leads` and `GET /api/admin/audit-logs` have proper pagination. All other list endpoints return all records, which will become a performance problem at scale.

**Missing Admin Endpoints:**
- No sorting parameter on any endpoint
- No health card CRUD endpoints
- No document upload endpoints
- No payment/invoice endpoints
- No corporate client endpoints
- No staff self-service endpoints

---

## 5. UI/UX PATTERN AUDIT

### Per-Screen Pattern Compliance

| Pattern | Leads | Appointments | Reviews | Parcels | Follow-Ups | Analytics | Users | Branches | Notifications | Audit Logs | Content | Testimonials | Billing |
|---------|-------|-------------|---------|---------|-----------|-----------|-------|----------|---------------|-----------|---------|-------------|---------|
| Loading State | YES | YES | YES | YES | YES | YES | YES | YES | YES | YES | YES | YES | YES |
| Empty State | YES | YES | Text only | Text only | YES | N/A (charts) | Text only | Text only | Text only | YES | YES | YES | N/A |
| Error State | Toast | Toast | Toast | Toast | Toast | Toast | Inline | Inline | Toast | Toast | Toast | Toast | Alert |
| Confirmation Modal | YES | NO | NO | NO | NO | NO | YES | YES | NO | NO | YES | YES | NO |
| Success Toast | YES | YES | YES | YES | YES | N/A | YES | YES | YES | N/A | YES | YES | YES |
| Bulk Actions | YES | NO | NO | NO | NO | NO | NO | NO | NO | NO | NO | NO | NO |
| Export CSV | YES | YES | NO | NO | YES | NO | NO | NO | NO | NO | NO | NO | NO |
| Column Toggle | NO | NO | NO | NO | NO | NO | NO | NO | NO | NO | NO | NO | NO |
| Saved Filters | NO | NO | NO | NO | NO | NO | NO | NO | NO | NO | NO | NO | NO |

### Summary

| Pattern | Implementation Rate |
|---------|-------------------|
| Loading States | 13/13 (100%) |
| Empty States (proper component) | 5/13 (38%) — rest use plain text |
| Error States | 13/13 (100%) — mix of toast and inline |
| Confirmation Modals | 4/13 (31%) — only on destructive delete actions |
| Success Toasts | 12/13 (92%) |
| Bulk Actions | 1/13 (8%) — only Leads tab |
| Export CSV | 3/13 (23%) — Leads, Appointments, Follow-Ups |
| Column Toggle | 0/13 (0%) |
| Saved Filters | 0/13 (0%) |

**Key Gaps:**
- Column toggle is completely missing across all tables
- Saved/bookmarkable filters do not exist
- Bulk actions only exist for leads — not for appointments, reviews, parcels, etc.
- CSV export missing from Reviews, Parcels, Users, Branches, Notifications, Audit Logs
- Many tabs use simple text instead of the proper `EmptyState` component with icon and action button

---

## 6. SECURITY AUDIT

| Requirement | Status | Details |
|-------------|--------|---------|
| HTTPS Only | PLATFORM-LEVEL | No explicit HTTPS redirect in app code. Handled by Replit/hosting platform reverse proxy. |
| API Rate Limiting | DONE | Global (100/15min) + route-specific limits on login, lead creation, contact, photo analysis, OTP. |
| CSRF Protection | N/A (BY DESIGN) | JWT Bearer tokens in Authorization header (not cookies), making CSRF attacks ineffective. |
| XSS Protection | DONE | Custom `sanitizeHtml` function escapes `<>/"'/` on user-submitted text fields. Applied to notifications, follow-ups, testimonials, articles, contact submissions. |
| SQL Injection Prevention | DONE | Drizzle ORM uses parameterized queries throughout. No raw SQL string concatenation. |
| File Upload Validation | PARTIAL | Base64 photo analysis checks for image presence and enforces 10MB limit. But no general file upload system exists, so no file type validation (mime type, extension) or virus scanning. |
| Role Validation Middleware | DONE | `requireRole(...roles)` middleware enforces per-endpoint access. `requireAuth` validates JWT. `requirePatientAuth` validates patient tokens. `verifyPatientOwnership` prevents cross-patient data access. |
| Helmet (Security Headers) | PARTIAL | Helmet is enabled but `contentSecurityPolicy` and `crossOriginEmbedderPolicy` are explicitly disabled. This means no CSP protection against XSS via injected scripts. |
| Input Validation | DONE | Zod schemas validate all POST/PATCH request bodies with field whitelists. Forbidden fields (id, createdAt, deletedAt) are blocked from PATCH updates. |
| PII Protection | DONE | Structured logging redacts passwords, emails, phone numbers, and medical data from logs. |
| Token Revocation | DONE | DB-backed `revoked_tokens` table. Tokens are checked on every authenticated request. Hourly cleanup of expired tokens. |
| Login Lockout | DONE | DB-backed `login_lockouts` table. 5 failed attempts = 15-minute lockout. |

**Security Score: 9/11 requirements met (82%)**

**Missing/Weak Areas:**
- Content Security Policy disabled — should be configured properly
- No file upload validation beyond base64 size check
- No HTTPS enforcement at application level (relies on platform)
- XSS sanitization is custom (basic regex) — should use a proven library like `DOMPurify` or `sanitize-html`
- No request body size validation beyond Express defaults

---

## 7. OVERALL COMPLETION SCORECARD

### Module Completion Summary

Scoring methodology: Each feature is categorized as DONE (100%), PARTIAL (50%), or NOT DONE (0%). Module score = weighted average.

| Module | PRD Features | DONE | PARTIAL | NOT DONE | Weighted Score |
|--------|-------------|------|---------|----------|---------------|
| 1. Authentication | 12 | 8 | 1 | 3 | 71% |
| 2. User Profiles | 18 | 5 | 4 | 9 | 39% |
| 3. Health Cards | 15 | 0 | 0 | 15 | 0% |
| 4. Medical Records | 9 | 3 | 2 | 4 | 44% |
| 5. Appointments | 8 | 3 | 4 | 1 | 63% |
| 6. Admin Dashboard | 9 | 3 | 1 | 5 | 39% |
| 7. Notifications | 8 | 2 | 2 | 4 | 38% |
| 8. Staff Management | 9 | 7 | 0 | 2 | 78% |
| 9. Corporate Clients | 5 | 0 | 0 | 5 | 0% |
| 10. Payments | 6 | 0 | 3 | 3 | 25% |
| **TOTAL** | **99** | **31** | **17** | **51** | **40%** |

*Calculation: (DONE count x 1.0 + PARTIAL count x 0.5) / Total features x 100*

**Methodology note:** This audit was conducted through automated code analysis of every file in the repository. Files analyzed include: `shared/schema.ts` (database schema), `server/routes.ts` (API endpoints), `server/auth.ts` (authentication), `server/storage.ts` (database queries), `server/email.ts` (email service), `server/sms.ts` (SMS service), `client/src/pages/admin.tsx` (admin dashboard), `client/src/pages/dashboard.tsx` (patient dashboard), and all 20+ public page components. Feature status was determined by checking for the actual code implementation — not comments, documentation, or planned features.

### Cross-Cutting Concerns

| Area | Score | Notes |
|------|-------|-------|
| Database Schema | 65% | 22 tables exist, ~11 more needed |
| API Endpoints | 55% | ~35 endpoints exist; most missing pagination/sorting |
| UI/UX Patterns | 45% | Loading/error states good; bulk ops, column toggle, saved filters missing |
| Security | 82% | Strong foundation; CSP and file validation gaps |
| Testing | 0% | No unit tests, API tests, integration tests, or load tests |
| Documentation | 40% | replit.md exists; no API docs (Swagger), no ER diagrams |
| Patient Self-Service | 15% | Can only view data and mark notifications read; cannot edit, book, upload, or pay |

### Overall Platform Readiness

| Metric | Score |
|--------|-------|
| PRD Feature Completion | **40%** |
| Production Readiness (as hair clinic CRM) | **55%** |
| Production Readiness (as Health Card System per PRD) | **25%** |

---

## 8. PRIORITY IMPROVEMENT ROADMAP

### CRITICAL (Must Build — Core Missing Functionality)

| # | Item | Module | Effort Estimate | Impact |
|---|------|--------|-----------------|--------|
| C1 | Health Cards table, CRUD API, Admin UI, QR code generation | Module 3 | 3-5 days | Enables the core product |
| C2 | Document upload system (S3 storage, `documents` table, upload API) | Module 4 | 2-3 days | Required for medical records |
| C3 | Forgot password flow (email reset link for admin users) | Module 1 | 1 day | Basic security requirement |
| C4 | Patient self-service profile editing | Module 2 | 1-2 days | Patient experience |
| C5 | Add pagination to ALL list endpoints (appointments, reviews, parcels, notifications, follow-ups, users, branches) | API | 2-3 days | Performance at scale |

### HIGH (Should Build — Significant Gaps)

| # | Item | Module | Effort Estimate | Impact |
|---|------|--------|-----------------|--------|
| H1 | Structured prescriptions (drug name, dosage, frequency, duration) | Module 4 | 2 days | Medical accuracy |
| H2 | Patient treatment payment flow (Razorpay/Stripe for INR) | Module 10 | 3-5 days | Revenue collection |
| H3 | Revenue dashboard and financial reporting | Module 6 | 2-3 days | Business intelligence |
| H4 | WhatsApp Business API integration | Module 7 | 2-3 days | Communication channel |
| H5 | Time-based appointment reminders (cron job, 24h before) | Module 5 | 1-2 days | Reduce no-shows |
| H6 | Corporate client module (table, bulk import, portal) | Module 9 | 5-7 days | B2B revenue |
| H7 | Patient self-service appointment booking | Module 5 | 2-3 days | Patient experience |
| H8 | Bulk actions on all admin tables (not just leads) | UI/UX | 2-3 days | Admin efficiency |
| H9 | Missing profile fields (DOB, emergency contact, allergies, blood group) | Module 2 | 1 day | Medical completeness |
| H10 | `payments` table and transaction history | Module 10 | 2 days | Financial tracking |

### MEDIUM (Nice to Have — Polish and Completeness)

| # | Item | Module | Effort Estimate | Impact |
|---|------|--------|-----------------|--------|
| M1 | Calendar view for appointments (not just list) | Module 5 | 2-3 days | Usability |
| M2 | Column toggle on data tables | UI/UX | 1-2 days | Customization |
| M3 | Saved/bookmarkable filters | UI/UX | 1-2 days | Admin efficiency |
| M4 | CSV export on ALL admin tables | UI/UX | 1 day | Data portability |
| M5 | Digital doctor signature capture | Module 4 | 1-2 days | Document authenticity |
| M6 | Branch comparison analytics | Module 6 | 1-2 days | Multi-branch insights |
| M7 | Device tracking and session management UI | Module 1 | 2 days | Security visibility |
| M8 | Notification delivery status tracking | Module 7 | 1-2 days | Communication reliability |
| M9 | Proper EmptyState components on all tabs | UI/UX | 0.5 days | Consistency |
| M10 | Content Security Policy configuration | Security | 0.5 days | Security hardening |
| M11 | Patient profile photo upload | Module 2 | 1 day | Personalization |
| M12 | Monthly/quarterly growth charts (not just 30-day) | Module 6 | 1 day | Business trends |
| M13 | Refund processing system | Module 10 | 1-2 days | Customer service |

### LOW (Future Enhancements)

| # | Item | Module | Effort Estimate | Impact |
|---|------|--------|-----------------|--------|
| L1 | Push notifications (FCM) | Module 7 | 2-3 days | Mobile engagement |
| L2 | Staff scheduling/shift management | Module 8 | 3-5 days | Operations |
| L3 | Patient mobile app (React Native) | Cross-cutting | 20+ days | Mobile experience |
| L4 | API documentation (Swagger/OpenAPI) | Documentation | 2 days | Developer experience |
| L5 | Automated testing suite (unit + integration) | Testing | 5-10 days | Code quality |
| L6 | Real-time queue management | Module 5 | 3-5 days | Clinic operations |
| L7 | Lab report integration | Module 4 | 3-5 days | Medical completeness |
| L8 | EMI/installment tracking | Module 10 | 2-3 days | Payment flexibility |
| L9 | ER diagram generation | Documentation | 0.5 days | Architecture visibility |
| L10 | Load testing (50k users, 5k concurrent) | Testing | 2-3 days | Performance validation |

### Technical Debt Items

| # | Item | Effort | Impact |
|---|------|--------|--------|
| TD1 | Split admin.tsx (~4,200 lines) into separate component files per tab | 2-3 days | Maintainability |
| TD2 | Replace custom XSS sanitizer with `sanitize-html` library | 0.5 days | Security |
| TD3 | Add sorting support to all API list endpoints | 1-2 days | Usability |
| TD4 | Normalize `users` table (add name, email, phone fields) | 1 day | Data completeness |
| TD5 | Add proper confirmation modals before all destructive actions | 1 day | Data safety |
| TD6 | Enable Content Security Policy in Helmet | 0.5 days | Security |
| TD7 | Add request ID correlation across email/SMS service calls | 0.5 days | Debugging |
| TD8 | Replace `age` integer field with proper `dateOfBirth` date field | 0.5 days | Data accuracy |

---

## APPENDIX A: COMPLETE FILE MAP

```
server/
  index.ts          - Express app setup, middleware, Vite integration
  auth.ts           - JWT generation, bcrypt, OTP, lockouts, token revocation
  routes.ts         - All API route handlers (~1,600 lines)
  storage.ts        - Database CRUD operations (Drizzle queries)
  db.ts             - PostgreSQL connection pool
  seed-sample-data.ts - Sample data seeding (25 leads, 40+ appointments, etc.)
  email.ts          - SendGrid email integration
  sms.ts            - Twilio SMS integration
  logger.ts         - Structured JSON logging with PII redaction

shared/
  schema.ts         - Drizzle ORM table definitions + Zod validation schemas
  models/chat.ts    - AI chat conversation/message tables

client/src/
  pages/
    admin.tsx       - Admin dashboard (~4,200 lines, 15 tabs, sidebar nav)
    dashboard.tsx   - Patient dashboard (OTP login, journey tracking)
    assessment.tsx  - Multi-step assessment form with AI photo analysis
    home.tsx        - Landing page
    + 16 more public pages
  components/
    navbar.tsx, footer.tsx, floating-cta.tsx, exit-intent-popup.tsx,
    social-proof-bar.tsx, engagement-sidebar.tsx, video-slider.tsx,
    before-after-slider.tsx, page-faq.tsx, medical-disclaimer.tsx,
    results-lightbox.tsx, + UI component library (ShadCN)
```

## APPENDIX B: EXISTING SAMPLE DATA

The system seeds the following sample data on startup (if < 10 leads exist):

| Entity | Count | Notes |
|--------|-------|-------|
| Leads | 25 | Various statuses, cities, conditions |
| Appointments | 40+ | Mix of home_visit and clinic_visit |
| Doctor Reviews | 11 | Various review statuses |
| Parcels | 11 | Various delivery statuses |
| Follow-Ups | 31 | Mix of pending, completed, overdue |
| Notifications | 51 | Various types and statuses |
| Audit Logs | 50+ | Simulated activity |
| Staff Accounts | 6 | dr.ritesh, dr.priyanka, sales.ravi, tech.sonu, support.anjali, marketing.neha |
| Treatment Plans | 5 | Basic to Premium tiers |
| Products | 10 | Hair care products |
| FAQs | 25+ | Across 5 categories |
| Testimonials | 6+ | Video and text |
| Articles | 6+ | Knowledge hub content |
| Branches | 3 | Mira Road, Andheri, Thane |

---

**END OF REPORT**

*This report was generated through automated code analysis of every file, route, schema, and component in the platform. All findings are based on actual implemented code — not documentation or planned features.*

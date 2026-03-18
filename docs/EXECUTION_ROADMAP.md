# Execution Roadmap — Roota Hair Clinic CRM

## Stage Overview

```
Stage 1: MVP Core CRM (Weeks 1-8)
  └── Foundation: Auth, Patients, Enhanced Leads, Sales Pipeline, Basic Billing

Stage 2: Automation & Reporting (Weeks 9-16)
  └── Workflows, Dashboards, Notifications, Inventory, Campaign Tracking

Stage 3: Advanced Intelligence & Scale (Weeks 17-24)
  └── Multi-location, Referrals, AI Analytics, Mobile App, Integrations
```

---

## Stage 1: MVP Core CRM (Weeks 1-8)

### Milestone 1.1 — Authentication & User Management (Week 1-2)

**Deliverables:**
- Replace single admin password with proper user authentication (email + bcrypt password)
- User roles table with RBAC middleware
- Login/logout with session management
- Role-based route protection (API + frontend)
- Super Admin user seeding

**Files to modify/create:**
- `shared/schema.ts` — Add user_roles table (preserve existing users table PK type)
- `server/auth.ts` — Authentication middleware
- `server/middleware/rbac.ts` — Role-based access control
- `client/src/pages/login.tsx` — Login page
- `server/routes.ts` — Replace adminAuth with RBAC middleware

**Dependencies:** None
**Risk:** Breaking existing admin functionality during migration
**Mitigation:** Feature flag for new auth, parallel operation until verified

### Milestone 1.2 — Patient Management (Week 2-3)

**Deliverables:**
- `patients` table (extended from leads)
- Lead-to-patient conversion workflow
- Patient profile page with full medical history
- Patient image upload and viewing
- Consent form creation and storage

**Files to create:**
- `shared/schema.ts` — Add patients, patient_images, consent_forms tables
- `server/routes/patients.ts` — Patient CRUD API
- `client/src/pages/patient-profile.tsx` — Patient detail page
- `client/src/pages/patients-list.tsx` — Patient listing with search/filter

**Dependencies:** Milestone 1.1 (authentication)

### Milestone 1.3 — Doctor & Technician Management (Week 3-4)

**Deliverables:**
- `doctors` table with profiles
- `technicians` table with profiles and area assignments
- Doctor availability calendar
- Case assignment workflow
- Doctor dashboard with pending reviews queue

**Files to create:**
- `shared/schema.ts` — Add doctors, technicians tables
- `server/routes/doctors.ts` — Doctor management API
- `server/routes/technicians.ts` — Technician management API
- `client/src/pages/doctor-dashboard.tsx` — Doctor work queue
- `client/src/pages/manage-doctors.tsx` — Admin doctor management

**Dependencies:** Milestone 1.1

### Milestone 1.4 — Sales Pipeline (Week 4-6)

**Deliverables:**
- `sales_pipeline` table with stage management
- `sales_activities` table for call/interaction logging
- `objections` table for objection tracking
- Kanban-style pipeline view
- Activity timeline per lead
- Lead scoring algorithm

**Files to create:**
- `shared/schema.ts` — Add sales_pipeline, sales_activities, objections tables
- `server/routes/sales.ts` — Sales CRM API
- `client/src/pages/sales-pipeline.tsx` — Kanban board
- `client/src/pages/lead-detail.tsx` — Enhanced lead page with activity timeline

**Dependencies:** Milestones 1.1, 1.2

### Milestone 1.5 — Basic Billing (Week 6-8)

**Deliverables:**
- `invoices` table with generation workflow
- `payments` table with recording
- `emi_schedules` table with tracking
- Invoice PDF generation
- Payment recording (manual entry, no gateway integration yet)
- Basic revenue dashboard

**Files to create:**
- `shared/schema.ts` — Add invoices, payments, emi_schedules tables
- `server/routes/billing.ts` — Billing API
- `client/src/pages/invoices.tsx` — Invoice management
- `client/src/pages/billing-dashboard.tsx` — Revenue overview

**Dependencies:** Milestones 1.2, 1.4

### Stage 1 Acceptance Criteria
- [ ] Users can log in with email/password
- [ ] Roles enforce data access restrictions
- [ ] Leads can be converted to patients
- [ ] Doctors have a work queue for reviews
- [ ] Sales agents can manage pipeline with activities
- [ ] Invoices can be created and payments recorded
- [ ] Basic revenue numbers visible

---

## Stage 2: Automation & Reporting (Weeks 9-16)

### Milestone 2.1 — Notification Engine (Week 9-10)

**Deliverables:**
- Multi-channel notification system (in-app, email, SMS)
- Notification templates with variable substitution
- Notification preferences per patient
- Notification queue with retry logic
- WhatsApp Business API integration (webhook-ready)

**Dependencies:** Stage 1 complete
**External:** Email service integration (Resend/SendGrid), SMS provider (MSG91/Twilio)

### Milestone 2.2 — Automation Workflows (Week 10-12)

**Deliverables:**
- Cron-based automation runner
- Lead follow-up automation (per AUTOMATION_WORKFLOW_PLAN.md)
- Appointment reminder automation
- Payment reminder automation
- EMI overdue alerts
- Lead aging alerts

**Dependencies:** Milestone 2.1

### Milestone 2.3 — Reporting Dashboards (Week 12-14)

**Deliverables:**
- CEO dashboard (revenue, growth, conversion)
- Marketing dashboard (CPL, ROAS, channel performance)
- Operations dashboard (appointments, technician utilization)
- Doctor dashboard (caseload, performance, ratings)
- Sales dashboard (pipeline, close rate, leaderboard)
- Exportable reports (CSV/PDF)

**Dependencies:** Stage 1 data models populated

### Milestone 2.4 — Inventory & Supply Management (Week 14-15)

**Deliverables:**
- `inventory_items` with stock tracking
- `stock_movements` for in/out logging
- `treatment_kits` linked to treatment plans
- `vendors` management
- `expiry_tracking` with alerts
- Auto-reserve on treatment activation
- Low stock alerts

**Dependencies:** Milestone 1.5 (billing triggers dispatch)

### Milestone 2.5 — Campaign & Attribution Tracking (Week 15-16)

**Deliverables:**
- `campaigns` management
- `campaign_metrics` daily tracking
- `lead_sources` UTM capture on all lead forms
- Attribution model (first/last touch)
- Campaign ROI calculator
- Integration with existing GA4/Meta Pixel tracking

**Dependencies:** Milestone 2.3 (dashboards)

### Stage 2 Acceptance Criteria
- [ ] Automated notifications fire on key events
- [ ] Follow-up reminders work without manual intervention
- [ ] All 5 role-based dashboards functional
- [ ] Inventory tracks stock levels with alerts
- [ ] Campaign performance visible with ROI

---

## Stage 3: Advanced Intelligence & Scale (Weeks 17-24)

### Milestone 3.1 — Multi-Location Support (Week 17-18)

**Deliverables:**
- `branches` table and management
- Branch-level data isolation
- Branch admin role
- Cross-branch patient transfer
- Branch performance comparison

**Dependencies:** Stage 2 complete

### Milestone 3.2 — Referral & Affiliate Program (Week 18-19)

**Deliverables:**
- `referral_codes` generation and management
- `referral_conversions` tracking
- Automatic reward crediting
- Referral dashboard
- Affiliate partner management

**Dependencies:** Milestone 1.5 (billing for reward calculation)

### Milestone 3.3 — Advanced Analytics & AI (Week 19-21)

**Deliverables:**
- Predictive lead scoring (based on historical conversion data)
- Churn prediction model
- Treatment outcome prediction
- AI-powered follow-up message generation
- Natural language dashboard queries
- Trend anomaly detection with alerts

**Dependencies:** 6+ months of data accumulation, OpenAI integration (already configured)

### Milestone 3.4 — Payment Gateway Integration (Week 21-22)

**Deliverables:**
- Razorpay/Stripe integration for online payments
- UPI payment support
- EMI provider integration
- Automatic payment reconciliation
- Payment link generation (shareable via WhatsApp)

**Dependencies:** Milestone 1.5, payment provider account setup
**External:** Razorpay/Stripe merchant account

### Milestone 3.5 — Support & Communication Hub (Week 22-23)

**Deliverables:**
- `support_tickets` with full lifecycle
- `ticket_messages` for threaded conversations
- WhatsApp Business API full integration
- Unified patient communication timeline
- SLA tracking and escalation
- Customer satisfaction scoring (CSAT/NPS)

**Dependencies:** Milestone 2.1 (notification engine)

### Milestone 3.6 — Audit, Compliance & Hardening (Week 23-24)

**Deliverables:**
- `audit_logs` table with comprehensive logging
- Audit trail viewer for admins
- Data export API for patient portability
- Compliance report generation
- Penetration testing and remediation
- Load testing and performance optimization
- Documentation and training materials

**Dependencies:** All prior milestones

### Stage 3 Acceptance Criteria
- [ ] Multiple branches operational with data isolation
- [ ] Referral program generating trackable conversions
- [ ] AI-powered insights accessible from dashboards
- [ ] Online payments processing end-to-end
- [ ] Support tickets with SLA tracking
- [ ] Full audit trail queryable by admins

---

## Tech Stack (Unchanged + Additions)

| Layer | Current | Additions for CRM |
|-------|---------|-------------------|
| Frontend | React + TypeScript + Vite | React Query mutations, form state management |
| UI | ShadCN + Tailwind | Data tables, charts (Recharts), Kanban board |
| Routing | Wouter | Additional authenticated routes |
| Backend | Express.js 5 + TypeScript | Modular route files, middleware chain |
| Database | PostgreSQL + Drizzle ORM | Additional tables, indexes, materialized views |
| Auth | Single password | bcrypt + sessions + RBAC |
| AI | OpenAI (Replit integration) | Predictive analytics, NLP queries |
| Email | None | Resend or SendGrid |
| SMS | None | MSG91 or Twilio |
| WhatsApp | None | WhatsApp Business API |
| Payments | None | Razorpay or Stripe |
| Storage | Local assets | Cloud storage for patient images |
| Monitoring | Console logs | Structured logging, error tracking |

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| Scope creep in Stage 1 | High | Medium | Strict milestone acceptance criteria |
| Data migration issues | Medium | High | Backward-compatible schema changes only |
| Auth migration breaks existing admin | Medium | High | Feature flag, parallel auth during transition |
| External API reliability (SMS/WhatsApp) | Medium | Medium | Fallback channels, retry queues |
| Performance degradation at scale | Low | High | Load testing at each stage, index optimization |
| Compliance gaps discovered | Low | Critical | Quarterly compliance review, legal consultation |

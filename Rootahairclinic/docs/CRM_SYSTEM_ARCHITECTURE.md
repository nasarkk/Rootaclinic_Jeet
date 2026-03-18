# CRM System Architecture — Roota Hair Clinic

## Module Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                        ROOTA CRM PLATFORM                           │
├─────────┬──────────┬───────────┬──────────┬──────────┬─────────────┤
│  LEAD   │ PATIENT  │  DOCTOR   │ TREATMENT│ MARKETING│   SALES     │
│  MGMT   │  MGMT    │  MGMT     │   OPS    │  MGMT    │   CRM       │
├─────────┼──────────┼───────────┼──────────┼──────────┼─────────────┤
│ FINANCE │INVENTORY │ REPORTING │  USERS   │  SUPPORT │  REFERRAL   │
│ BILLING │ SUPPLY   │ ANALYTICS │  ROLES   │  TICKETS │  AFFILIATE  │
└─────────┴──────────┴───────────┴──────────┴──────────┴─────────────┘
```

---

## MODULE 1: Lead Management

### Purpose
Capture, qualify, assign, and convert inbound leads from all channels into scheduled consultations.

### User Roles
- Sales Agent (primary owner)
- Marketing Manager (source analytics)
- Admin (override, reassign)

### Data Entities
- `leads` — core lead record
- `lead_activities` — timeline of all interactions (calls, messages, status changes)
- `lead_assignments` — agent assignment history
- `lead_sources` — UTM parameters, campaign IDs, referral codes

### Workflow States
```
new → contacted → qualified → consultation_scheduled → consultation_completed → converted → lost
                                                                                    ↓
                                                                              lost_reason logged
```

### Automations
| Trigger | Action | Delay |
|---------|--------|-------|
| Lead created | Auto-assign to available sales agent | Immediate |
| Lead created | Send WhatsApp welcome message | 5 min |
| Lead `new` for 1h | Notify assigned agent | 1h |
| Lead `new` for 24h | Escalate to sales manager | 24h |
| Lead `contacted` for 72h | Auto follow-up SMS | 72h |
| Lead `qualified` | Prompt agent to schedule consultation | Immediate |
| Lead `lost` | Add to retargeting audience | Immediate |

### Permissions
| Role | View | Create | Edit | Delete | Assign | Export |
|------|------|--------|------|--------|--------|--------|
| Sales Agent | Own leads | Yes | Own | No | No | No |
| Sales Manager | Team leads | Yes | Team | No | Yes | Yes |
| Marketing Manager | All (read) | No | No | No | No | Yes |
| Admin | All | Yes | All | Yes | Yes | Yes |

### KPIs
- Lead response time (target: <15 min)
- Contact rate (target: >80%)
- Qualification rate (target: >40%)
- Conversion rate (target: >15%)
- Cost per lead by source
- Lead aging distribution

---

## MODULE 2: Patient Management

### Purpose
Manage the complete patient profile from first contact through active treatment and long-term retention.

### User Roles
- Doctor (medical data owner)
- Sales Agent (communication)
- Technician (visit data)
- Patient (self-service portal)

### Data Entities
- `patients` — extended profile (demographics, medical history, risk category, lifetime value)
- `patient_medical_records` — diagnosis history, prescriptions, lab results
- `patient_images` — scalp photos, before/after images (timestamped)
- `consent_forms` — versioned consent records with digital signatures
- `patient_communications` — call logs, messages, emails
- `patient_risk_assessments` — risk category (low/medium/high), flags

### Lifecycle States
```
lead → patient_registered → consultation_pending → diagnosed → treatment_active → treatment_complete → retention → churned
```

### Patient Profile Includes
- Personal info (name, age, gender, contact, address, city)
- Medical history (conditions, allergies, medications, family history)
- Hair assessment data (hair score, severity, areas affected, duration)
- Treatment history (all plans, prescriptions, procedures)
- Scalp analysis reports with images
- Consent form records (versioned)
- All prescriptions (linked to doctor reviews)
- Follow-up schedule and history
- Risk category (auto-calculated from severity + compliance)
- Lifetime value (total payments)
- Communication history (calls, messages, emails)
- Satisfaction scores (from follow-up surveys)

### Automations
| Trigger | Action |
|---------|--------|
| Patient registered | Create welcome notification, schedule intake call |
| Treatment started | Schedule milestone follow-ups (30/60/90/180 days) |
| Follow-up missed | Alert assigned agent + doctor |
| Treatment completing | Trigger retention campaign 30 days before end |
| No activity 90 days | Flag as at-risk for churn |
| Before/after photos uploaded | Auto-generate progress report |

### Permissions
| Role | Medical Data | Contact Info | Images | Financials |
|------|-------------|-------------|--------|-----------|
| Doctor | Full | Read | Full | No |
| Technician | Limited | Read | Upload | No |
| Sales Agent | No | Full | No | Limited |
| Patient | Own | Own | Own | Own |
| Admin | Full | Full | Full | Full |

### KPIs
- Patient satisfaction score
- Treatment completion rate
- Average treatment duration
- Churn rate (30/60/90 day)
- Lifetime value
- Referral rate

---

## MODULE 3: Doctor Management

### Purpose
Manage doctor profiles, availability, case assignments, performance tracking, and revenue attribution.

### Data Entities
- `doctors` — profile, specializations, qualifications, bio, photo
- `doctor_availability` — weekly calendar slots, leave days, capacity
- `doctor_cases` — case assignments with outcomes
- `doctor_performance` — monthly metrics (cases reviewed, success rate, response time)

### Workflow
```
Case Assigned → Review In Progress → Diagnosis Complete → Treatment Plan Created → Patient Notified
                      ↓
              Request Additional Info (samples, photos, tests)
```

### KPIs
- Cases reviewed per week
- Average review turnaround time (target: <24h)
- Treatment success rate (improvement at 6 months)
- Patient satisfaction rating
- Revenue attributed (total treatment value from their cases)

---

## MODULE 4: Treatment Operations

### Purpose
Manage end-to-end treatment delivery including home visits, technician dispatch, inventory allocation, and treatment monitoring.

### Data Entities
- `home_visits` — extended appointment data (location, route, duration, checklist)
- `technicians` — profiles, certifications, assigned areas, availability
- `visit_checklists` — standardized checklist items per visit type
- `treatment_sessions` — individual treatment applications/sessions
- `complications` — logged issues (severity, resolution, follow-up required)
- `before_after_images` — timestamped patient progress photos

### Visit Workflow
```
Scheduled → Technician Assigned → En Route → In Progress → Completed → Samples Submitted → Doctor Review Queued
                                       ↓
                                  Rescheduled / Cancelled
```

### Treatment Checklist (Home Visit)
1. Patient identity verification
2. Consent form signed (digital)
3. Scalp photography (standardized angles)
4. Sample collection (if applicable)
5. Treatment application (if follow-up visit)
6. Post-treatment instructions provided
7. Next visit scheduled
8. Patient satisfaction check

### Automations
| Trigger | Action |
|---------|--------|
| Visit scheduled | Assign nearest available technician |
| Visit T-24h | SMS reminder to patient + technician |
| Visit T-2h | Push notification to technician with route |
| Visit completed | Auto-queue doctor review |
| Samples collected | Track sample delivery to lab |
| Complication logged | Escalate to doctor immediately |

---

## MODULE 5: Marketing Management

### Purpose
Track campaign performance, calculate ROI, manage attribution, and optimize the acquisition funnel.

### Data Entities
- `campaigns` — name, channel, budget, start/end date, status
- `campaign_metrics` — daily spend, impressions, clicks, leads, conversions
- `utm_tracking` — source, medium, campaign, term, content per lead
- `retargeting_audiences` — segment definitions, sync status
- `landing_pages` — URL, variant, conversion rate

### Attribution Model
Multi-touch attribution with configurable weights:
- First touch: 40% (awareness credit)
- Last touch: 40% (conversion credit)
- Assist touches: 20% (distributed)

### Channel Performance Dashboard
| Metric | Per Channel |
|--------|------------|
| Spend | Daily/weekly/monthly |
| Impressions | Total, unique |
| Clicks | Total, CTR |
| Leads | Count, CPL |
| Conversions | Count, CPA |
| Revenue | Attributed, ROAS |

### KPIs
- Cost per lead (CPL) by channel
- Cost per acquisition (CPA)
- Return on ad spend (ROAS)
- Lead-to-consultation conversion rate
- Consultation-to-payment conversion rate
- Channel mix optimization

---

## MODULE 6: Sales CRM

### Purpose
Manage the sales pipeline from qualified lead to closed deal with objection handling, discount workflows, and EMI management.

### Data Entities
- `sales_pipeline` — stage, value, probability, expected close date
- `sales_activities` — calls, demos, proposals, negotiations
- `objections` — logged objections with resolution strategies
- `discounts` — requested discounts with approval chain
- `offers` — active promotional offers, validity, terms
- `emi_applications` — EMI requests, approval status, schedule

### Pipeline Stages
```
Qualified → Consultation Done → Treatment Proposed → Negotiation → Payment Pending → Closed Won / Closed Lost
```

### Discount Approval Flow
```
Agent requests discount → Manager reviews (up to 15%) → Director reviews (up to 25%) → Auto-reject above 25%
```

### KPIs
- Pipeline value (total, by stage)
- Win rate
- Average deal size
- Sales cycle length
- Discount rate (average %)
- EMI adoption rate
- Agent performance ranking

---

## MODULE 7: Finance & Billing

### Purpose
Manage invoicing, payments, EMI tracking, refunds, doctor payouts, and revenue reporting.

### Data Entities
- `invoices` — patient, amount, tax, status, payment method, due date
- `payments` — transaction records, gateway reference, amount, date
- `emi_schedules` — installment breakdown, due dates, paid status
- `refunds` — reason, amount, approval status, processed date
- `doctor_payouts` — doctor, period, cases, amount, status
- `commissions` — agent, type, amount, linked deal

### Invoice States
```
Draft → Sent → Partially Paid → Paid → Overdue → Refund Requested → Refunded
```

### Automations
| Trigger | Action |
|---------|--------|
| Treatment plan accepted | Generate invoice |
| EMI due in 3 days | Send payment reminder |
| EMI overdue 7 days | Escalate to finance team |
| Full payment received | Trigger treatment dispatch |
| Refund approved | Process refund, update records |
| Month end | Calculate doctor payouts |

### KPIs
- Monthly recurring revenue (MRR)
- Average revenue per patient (ARPP)
- Payment collection rate
- EMI default rate
- Refund rate
- Outstanding receivables aging

---

## MODULE 8: Inventory & Supply

### Purpose
Track medicine stock, treatment kits, dispatch logistics, vendor management, and expiry monitoring.

### Data Entities
- `inventory_items` — SKU, name, category, unit, current stock, reorder level
- `stock_movements` — type (in/out), quantity, reference, date
- `treatment_kits` — kit composition (items + quantities), linked to treatment plan
- `dispatch_log` — patient, kit, courier, tracking, status
- `vendors` — supplier profiles, lead time, pricing
- `expiry_tracking` — batch, expiry date, item, quantity

### Automations
| Trigger | Action |
|---------|--------|
| Stock below reorder level | Alert procurement team |
| Item expiring in 30 days | Flag for priority dispatch or disposal |
| Treatment plan activated | Reserve kit items from inventory |
| Parcel delivered | Deduct from stock, update patient record |
| New vendor PO placed | Track expected delivery date |

### KPIs
- Stock turnover rate
- Stockout incidents
- Wastage rate (expired items)
- Average dispatch time
- Vendor delivery reliability

---

## MODULE 9: Reporting & Analytics Dashboard

### Role-Based Dashboards

#### CEO Dashboard
| KPI | Visualization | Alert |
|-----|--------------|-------|
| Revenue (MTD/QTD/YTD) | Line chart + target | Below 80% target |
| New patients this month | Counter + trend | Below forecast |
| Conversion rate | Funnel chart | Drop >5% MoM |
| Customer acquisition cost | Bar by channel | CAC > LTV/3 |
| Treatment success rate | Gauge | Below 85% |
| Active treatments | Counter | Capacity >90% |

#### Marketing Head Dashboard
| KPI | Visualization | Alert |
|-----|--------------|-------|
| CPL by channel | Bar chart | CPL >2x target |
| Campaign ROAS | Table + sparkline | ROAS <2x |
| Lead volume trend | Area chart | Drop >20% WoW |
| Funnel conversion rates | Funnel | Any stage drop >10% |
| Top performing creatives | Ranked table | None |

#### Operations Head Dashboard
| KPI | Visualization | Alert |
|-----|--------------|-------|
| Appointments today/week | Calendar + counter | Overbooked |
| Technician utilization | Heat map | Under 60% or over 90% |
| Average visit duration | Bar chart | Above 60 min |
| Pending doctor reviews | Counter | Backlog >48h |
| Inventory alerts | List | Any stockout |
| Complication rate | Gauge | Above 2% |

#### Doctor Dashboard
| KPI | Visualization | Alert |
|-----|--------------|-------|
| Pending reviews | Queue list | Backlog >24h |
| Cases this month | Counter + trend | None |
| Average review time | Timer | Above 4h |
| Treatment outcomes | Success rate | Below 80% |
| Patient satisfaction | Star rating | Below 4.0 |

#### Sales Team Dashboard
| KPI | Visualization | Alert |
|-----|--------------|-------|
| My leads today | List | Uncontacted >1h |
| Pipeline value | Funnel | Below target |
| Close rate | Gauge | Below 15% |
| Follow-ups due | List | Overdue |
| Leaderboard | Ranked table | None |

---

## MODULE 10: User Roles & Permission System

### Role Definitions

| Role | Description | Data Scope |
|------|------------|------------|
| Super Admin | Full system access, user management | Global |
| Admin | Operational management, no user mgmt | Global |
| Doctor | Medical records, case review, prescriptions | Assigned patients |
| Sales Agent | Lead management, pipeline, follow-ups | Assigned leads |
| Sales Manager | Team oversight, reporting, approvals | Team scope |
| Technician | Visit execution, sample collection | Assigned visits |
| Marketing Manager | Campaign management, analytics | Marketing data |
| Finance Team | Billing, payments, payouts | Financial data |
| Customer Support | Ticket management, patient queries | All patients (limited) |
| Patient | Self-service portal | Own data only |

### Permission Matrix

| Permission | Super Admin | Admin | Doctor | Sales Agent | Sales Mgr | Technician | Marketing | Finance | Support |
|-----------|:-----------:|:-----:|:------:|:-----------:|:---------:|:----------:|:---------:|:-------:|:-------:|
| Manage users | W | R | - | - | - | - | - | - | - |
| View all leads | W | W | R | Own | Team | - | R | - | R |
| Edit medical records | - | - | W | - | - | - | - | - | - |
| View financial data | W | W | - | - | R | - | - | W | - |
| Manage inventory | W | W | - | - | - | - | - | - | - |
| View analytics | W | W | Own | Own | Team | - | Marketing | Finance | - |
| Approve discounts | W | W | - | - | W | - | - | - | - |
| Export data | W | W | - | - | W | - | W | W | - |
| Manage campaigns | W | R | - | - | - | - | W | - | - |
| Process refunds | W | W | - | - | - | - | - | W | - |

W = Write/Full, R = Read only, Own = Own records, Team = Team records, - = No access

# Database Architecture Blueprint — Roota Hair Clinic CRM

## 1. Current Schema (Existing Tables)

| Table | Purpose | Records |
|-------|---------|---------|
| users | Basic auth accounts | UUID PK |
| leads | Patient assessment data | Serial PK |
| testimonials | Patient testimonials | Serial PK |
| articles | Knowledge hub content | Serial PK |
| faqs | FAQ entries | Serial PK |
| contact_submissions | Contact form data | Serial PK |
| appointments | Visit scheduling | Serial PK, FK → leads |
| doctor_reviews | Doctor diagnosis records | Serial PK, FK → leads |
| parcels | Package tracking | Serial PK, FK → leads |
| treatment_plans | Plan catalog | Serial PK |
| notifications | System notifications | Serial PK, FK → leads |
| follow_ups | Follow-up scheduling | Serial PK, FK → leads |
| conversations | AI chat sessions | UUID PK |
| messages | AI chat messages | UUID PK, FK → conversations |

## 2. Expanded Schema — New Tables

### 2.1 Core Entity Tables

```
patients
├── id: serial PK
├── lead_id: integer FK → leads (nullable, original lead)
├── full_name: text NOT NULL
├── email: text NOT NULL
├── phone: text NOT NULL UNIQUE
├── date_of_birth: date
├── gender: text
├── blood_group: text
├── address_line1: text
├── address_line2: text
├── city: text
├── state: text
├── pincode: text
├── emergency_contact_name: text
├── emergency_contact_phone: text
├── medical_history: jsonb (allergies, conditions, medications)
├── risk_category: text DEFAULT 'low' (low/medium/high)
├── lifetime_value: integer DEFAULT 0
├── status: text DEFAULT 'active' (active/inactive/churned)
├── created_at: timestamp
├── updated_at: timestamp
├── deleted_at: timestamp (soft delete)
```

```
doctors
├── id: serial PK
├── user_id: varchar FK → users
├── full_name: text NOT NULL
├── specializations: text[] (dermatology, trichology, transplant_surgery)
├── qualifications: text NOT NULL
├── experience_years: integer
├── bio: text
├── photo_url: text
├── license_number: text
├── phone: text
├── email: text
├── consultation_fee: integer
├── max_daily_cases: integer DEFAULT 20
├── status: text DEFAULT 'active'
├── created_at: timestamp
```

```
technicians
├── id: serial PK
├── user_id: varchar FK → users
├── full_name: text NOT NULL
├── phone: text NOT NULL
├── email: text
├── certifications: text[]
├── assigned_areas: text[] (city/zone codes)
├── max_daily_visits: integer DEFAULT 6
├── status: text DEFAULT 'active'
├── created_at: timestamp
```

### 2.2 Operations Tables

```
home_visits (extends appointments)
├── id: serial PK
├── appointment_id: integer FK → appointments
├── technician_id: integer FK → technicians
├── patient_id: integer FK → patients
├── location_lat: numeric
├── location_lng: numeric
├── actual_start_time: timestamp
├── actual_end_time: timestamp
├── checklist_completed: jsonb (array of checklist items with status)
├── samples_collected: boolean DEFAULT false
├── sample_tracking_id: text
├── patient_signature: text (base64 or URL)
├── notes: text
├── status: text DEFAULT 'pending'
├── created_at: timestamp
```

```
patient_images
├── id: serial PK
├── patient_id: integer FK → patients
├── visit_id: integer FK → home_visits (nullable)
├── image_url: text NOT NULL
├── image_type: text NOT NULL (scalp_front/scalp_top/scalp_back/before/after/progress)
├── angle: text
├── notes: text
├── captured_by: integer FK → technicians (nullable)
├── captured_at: timestamp NOT NULL
├── created_at: timestamp
```

```
consent_forms
├── id: serial PK
├── patient_id: integer FK → patients
├── form_type: text NOT NULL (treatment_consent/data_consent/photo_consent)
├── version: text NOT NULL
├── content_hash: text NOT NULL
├── signed_at: timestamp NOT NULL
├── signature_data: text (base64)
├── ip_address: text
├── created_at: timestamp
```

```
complications
├── id: serial PK
├── patient_id: integer FK → patients
├── visit_id: integer FK → home_visits (nullable)
├── severity: text NOT NULL (mild/moderate/severe)
├── description: text NOT NULL
├── reported_by: varchar FK → users
├── doctor_id: integer FK → doctors (nullable, assigned for review)
├── resolution: text
├── resolved_at: timestamp
├── status: text DEFAULT 'open' (open/under_review/resolved)
├── created_at: timestamp
```

### 2.3 Marketing & Sales Tables

```
campaigns
├── id: serial PK
├── name: text NOT NULL
├── channel: text NOT NULL (meta/google/organic/referral/whatsapp/youtube)
├── budget: integer
├── start_date: date
├── end_date: date
├── status: text DEFAULT 'draft' (draft/active/paused/completed)
├── external_campaign_id: text (Meta/Google campaign ID)
├── notes: text
├── created_at: timestamp
```

```
campaign_metrics
├── id: serial PK
├── campaign_id: integer FK → campaigns
├── date: date NOT NULL
├── spend: integer DEFAULT 0
├── impressions: integer DEFAULT 0
├── clicks: integer DEFAULT 0
├── leads_generated: integer DEFAULT 0
├── conversions: integer DEFAULT 0
├── revenue_attributed: integer DEFAULT 0
├── created_at: timestamp
├── UNIQUE(campaign_id, date)
```

```
lead_sources
├── id: serial PK
├── lead_id: integer FK → leads
├── utm_source: text
├── utm_medium: text
├── utm_campaign: text
├── utm_term: text
├── utm_content: text
├── referral_code: text
├── landing_page: text
├── campaign_id: integer FK → campaigns (nullable)
├── created_at: timestamp
```

```
sales_pipeline
├── id: serial PK
├── patient_id: integer FK → patients
├── lead_id: integer FK → leads
├── assigned_agent: varchar FK → users
├── stage: text NOT NULL DEFAULT 'qualified'
├── deal_value: integer
├── probability: integer DEFAULT 50
├── expected_close_date: date
├── actual_close_date: date
├── loss_reason: text
├── notes: text
├── created_at: timestamp
├── updated_at: timestamp
```

```
sales_activities
├── id: serial PK
├── pipeline_id: integer FK → sales_pipeline
├── agent_id: varchar FK → users
├── activity_type: text NOT NULL (call/whatsapp/email/meeting/note)
├── subject: text
├── description: text
├── outcome: text (connected/no_answer/voicemail/callback/objection)
├── duration_seconds: integer
├── created_at: timestamp
```

```
objections
├── id: serial PK
├── pipeline_id: integer FK → sales_pipeline
├── objection_type: text (price/timing/trust/alternative/spouse)
├── description: text NOT NULL
├── resolution: text
├── resolved: boolean DEFAULT false
├── created_at: timestamp
```

### 2.4 Finance Tables

```
invoices
├── id: serial PK
├── invoice_number: text NOT NULL UNIQUE
├── patient_id: integer FK → patients
├── treatment_plan_id: integer FK → treatment_plans
├── subtotal: integer NOT NULL
├── tax_amount: integer DEFAULT 0
├── discount_amount: integer DEFAULT 0
├── total_amount: integer NOT NULL
├── paid_amount: integer DEFAULT 0
├── status: text DEFAULT 'draft' (draft/sent/partially_paid/paid/overdue/cancelled/refunded)
├── due_date: date
├── payment_method: text
├── notes: text
├── created_by: varchar FK → users
├── created_at: timestamp
├── updated_at: timestamp
```

```
payments
├── id: serial PK
├── invoice_id: integer FK → invoices
├── patient_id: integer FK → patients
├── amount: integer NOT NULL
├── payment_method: text NOT NULL (card/upi/netbanking/cash/emi)
├── gateway_reference: text
├── gateway_name: text
├── status: text DEFAULT 'pending' (pending/completed/failed/refunded)
├── paid_at: timestamp
├── created_at: timestamp
```

```
emi_schedules
├── id: serial PK
├── invoice_id: integer FK → invoices
├── patient_id: integer FK → patients
├── installment_number: integer NOT NULL
├── amount: integer NOT NULL
├── due_date: date NOT NULL
├── paid_date: date
├── status: text DEFAULT 'upcoming' (upcoming/due/paid/overdue/defaulted)
├── payment_id: integer FK → payments (nullable)
├── created_at: timestamp
```

```
refunds
├── id: serial PK
├── invoice_id: integer FK → invoices
├── payment_id: integer FK → payments
├── patient_id: integer FK → patients
├── amount: integer NOT NULL
├── reason: text NOT NULL
├── approved_by: varchar FK → users (nullable)
├── status: text DEFAULT 'requested' (requested/approved/processed/rejected)
├── processed_at: timestamp
├── created_at: timestamp
```

```
doctor_payouts
├── id: serial PK
├── doctor_id: integer FK → doctors
├── period_start: date NOT NULL
├── period_end: date NOT NULL
├── cases_count: integer NOT NULL
├── total_revenue: integer NOT NULL
├── payout_amount: integer NOT NULL
├── commission_rate: numeric NOT NULL
├── status: text DEFAULT 'calculated' (calculated/approved/paid)
├── paid_at: timestamp
├── created_at: timestamp
```

### 2.5 Inventory Tables

```
inventory_items
├── id: serial PK
├── sku: text NOT NULL UNIQUE
├── name: text NOT NULL
├── category: text NOT NULL (medicine/kit_component/consumable/equipment)
├── unit: text NOT NULL (piece/ml/mg/box)
├── current_stock: integer DEFAULT 0
├── reorder_level: integer DEFAULT 10
├── unit_cost: integer
├── unit_price: integer
├── status: text DEFAULT 'active'
├── created_at: timestamp
├── updated_at: timestamp
```

```
stock_movements
├── id: serial PK
├── item_id: integer FK → inventory_items
├── movement_type: text NOT NULL (purchase/dispatch/return/adjustment/expired)
├── quantity: integer NOT NULL
├── reference_type: text (parcel/visit/purchase_order)
├── reference_id: integer
├── notes: text
├── performed_by: varchar FK → users
├── created_at: timestamp
```

```
treatment_kits
├── id: serial PK
├── treatment_plan_id: integer FK → treatment_plans
├── name: text NOT NULL
├── items: jsonb NOT NULL (array of {item_id, quantity})
├── status: text DEFAULT 'active'
├── created_at: timestamp
```

```
vendors
├── id: serial PK
├── name: text NOT NULL
├── contact_person: text
├── phone: text
├── email: text
├── address: text
├── gst_number: text
├── lead_time_days: integer
├── payment_terms: text
├── status: text DEFAULT 'active'
├── created_at: timestamp
```

```
expiry_tracking
├── id: serial PK
├── item_id: integer FK → inventory_items
├── batch_number: text NOT NULL
├── quantity: integer NOT NULL
├── manufacture_date: date
├── expiry_date: date NOT NULL
├── status: text DEFAULT 'active' (active/expiring_soon/expired/disposed)
├── created_at: timestamp
```

### 2.6 Support & Communication Tables

```
support_tickets
├── id: serial PK
├── patient_id: integer FK → patients
├── subject: text NOT NULL
├── description: text NOT NULL
├── category: text (billing/treatment/delivery/complaint/general)
├── priority: text DEFAULT 'medium' (low/medium/high/urgent)
├── assigned_to: varchar FK → users (nullable)
├── status: text DEFAULT 'open' (open/in_progress/waiting_customer/resolved/closed)
├── resolved_at: timestamp
├── created_at: timestamp
├── updated_at: timestamp
```

```
ticket_messages
├── id: serial PK
├── ticket_id: integer FK → support_tickets
├── sender_type: text NOT NULL (patient/agent/system)
├── sender_id: varchar
├── message: text NOT NULL
├── created_at: timestamp
```

### 2.7 Referral & Affiliate Tables

```
referral_codes
├── id: serial PK
├── patient_id: integer FK → patients (referrer)
├── code: text NOT NULL UNIQUE
├── reward_type: text DEFAULT 'discount' (discount/cashback/credit)
├── reward_value: integer NOT NULL
├── max_uses: integer
├── times_used: integer DEFAULT 0
├── status: text DEFAULT 'active'
├── expires_at: timestamp
├── created_at: timestamp
```

```
referral_conversions
├── id: serial PK
├── referral_code_id: integer FK → referral_codes
├── referrer_patient_id: integer FK → patients
├── referred_lead_id: integer FK → leads
├── referred_patient_id: integer FK → patients (nullable, after conversion)
├── status: text DEFAULT 'pending' (pending/converted/rewarded/expired)
├── reward_amount: integer
├── rewarded_at: timestamp
├── created_at: timestamp
```

### 2.8 Audit & System Tables

```
audit_logs
├── id: serial PK
├── user_id: varchar FK → users
├── action: text NOT NULL (create/update/delete/login/export/view)
├── entity_type: text NOT NULL
├── entity_id: text NOT NULL
├── old_values: jsonb
├── new_values: jsonb
├── ip_address: text
├── user_agent: text
├── created_at: timestamp
```

```
user_roles
├── id: serial PK
├── user_id: varchar FK → users
├── role: text NOT NULL
├── scope: text DEFAULT 'global' (global/branch/team)
├── scope_id: text (branch_id or team_id)
├── granted_by: varchar FK → users
├── created_at: timestamp
├── UNIQUE(user_id, role, scope, scope_id)
```

```
branches
├── id: serial PK
├── name: text NOT NULL
├── city: text NOT NULL
├── state: text NOT NULL
├── address: text
├── phone: text
├── email: text
├── manager_id: varchar FK → users (nullable)
├── status: text DEFAULT 'active'
├── created_at: timestamp
```

## 3. Entity Relationship Summary

```
patients ←──── leads (1:1 upgrade)
    │
    ├── appointments → home_visits → technicians
    ├── doctor_reviews → doctors
    ├── parcels
    ├── treatment_plans
    ├── notifications
    ├── follow_ups
    ├── patient_images
    ├── consent_forms
    ├── complications
    ├── invoices → payments → emi_schedules
    ├── refunds
    ├── support_tickets → ticket_messages
    ├── referral_codes → referral_conversions
    ├── sales_pipeline → sales_activities, objections
    └── patient_communications

campaigns → campaign_metrics
leads → lead_sources
inventory_items → stock_movements, expiry_tracking
treatment_plans → treatment_kits
doctors → doctor_payouts
users → user_roles, audit_logs
branches (multi-location)
```

## 4. Indexing Strategy

### Primary Indexes (auto-created)
- All `id` columns (PK)
- All `UNIQUE` constraints

### Performance Indexes Required
```sql
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_phone ON leads(phone);
CREATE INDEX idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX idx_leads_source ON leads(source);
CREATE INDEX idx_patients_phone ON patients(phone);
CREATE INDEX idx_patients_status ON patients(status);
CREATE INDEX idx_patients_city ON patients(city);
CREATE INDEX idx_appointments_lead_id ON appointments(lead_id);
CREATE INDEX idx_appointments_status_date ON appointments(status, scheduled_date);
CREATE INDEX idx_doctor_reviews_lead_id ON doctor_reviews(lead_id);
CREATE INDEX idx_doctor_reviews_status ON doctor_reviews(review_status);
CREATE INDEX idx_invoices_patient_id ON invoices(patient_id);
CREATE INDEX idx_invoices_status ON invoices(status);
CREATE INDEX idx_payments_invoice_id ON payments(invoice_id);
CREATE INDEX idx_emi_schedules_due_date ON emi_schedules(due_date, status);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_logs_user ON audit_logs(user_id, created_at DESC);
CREATE INDEX idx_stock_movements_item ON stock_movements(item_id, created_at DESC);
CREATE INDEX idx_campaign_metrics_date ON campaign_metrics(campaign_id, date);
CREATE INDEX idx_sales_pipeline_stage ON sales_pipeline(stage, assigned_agent);
CREATE INDEX idx_referral_codes_code ON referral_codes(code);
CREATE INDEX idx_support_tickets_status ON support_tickets(status, priority);
```

## 5. Soft Delete Strategy
All patient-facing tables use `deleted_at: timestamp (nullable)`:
- `NULL` = active record
- `timestamp` = soft deleted
- All queries filter `WHERE deleted_at IS NULL` by default
- Admin can view deleted records
- Hard delete only after 7-year retention period (medical compliance)

## 6. Data Privacy Structure
- Patient medical data (medical_history, diagnosis, prescription): encrypted at rest
- Consent forms: immutable records with content hash verification
- Audit logs: append-only, no delete
- Personal data export: API endpoint for patient data portability
- Data deletion: soft delete with 30-day grace, then anonymization (not hard delete for medical records)

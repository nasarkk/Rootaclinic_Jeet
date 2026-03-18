# Database Schema

## Overview

The database uses PostgreSQL with Drizzle ORM. The schema is defined in `shared/schema.ts` (21 tables) and `shared/models/chat.ts` (2 tables), totaling 23 tables organized around a multi-tenant architecture.

## Entity Relationship Diagram

```
tenants (1) ──→ (N) branches
tenants (1) ──→ (N) users
tenants (1) ──→ (N) leads
tenants (1) ──→ (N) subscriptions

leads (1) ──→ (N) appointments
leads (1) ──→ (N) doctor_reviews
leads (1) ──→ (N) parcels
leads (1) ──→ (N) notifications
leads (1) ──→ (N) follow_ups

treatment_plans (1) ──→ (N) doctor_reviews

branches (1) ──→ (N) users
branches (1) ──→ (N) leads
branches (1) ──→ (N) appointments

conversations (1) ──→ (N) messages
```

## Table Descriptions

### `tenants`
Root entity for multi-tenant isolation. Each clinic organization is a tenant.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | serial | PK | Auto-incrementing tenant ID |
| name | text | NOT NULL | Clinic organization name |
| slug | text | NOT NULL, UNIQUE | URL-friendly identifier |
| email | text | | Contact email |
| phone | text | | Contact phone |
| plan | text | NOT NULL, DEFAULT 'free' | Subscription plan tier |
| is_active | boolean | NOT NULL, DEFAULT true | Active status |
| created_at | timestamp | NOT NULL, DEFAULT NOW() | Creation timestamp |
| updated_at | timestamp | NOT NULL, DEFAULT NOW() | Last update timestamp |

### `branches`
Physical clinic locations within a tenant.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | serial | PK | Branch ID |
| tenant_id | integer | FK → tenants.id (SET NULL) | Parent tenant |
| name | text | NOT NULL | Branch name |
| city | text | NOT NULL | City |
| state | text | NOT NULL | State |
| address | text | | Full address |
| phone | text | | Branch phone |
| email | text | | Branch email |
| is_active | boolean | NOT NULL, DEFAULT true | Active status |
| created_at | timestamp | NOT NULL, DEFAULT NOW() | |
| updated_at | timestamp | NOT NULL, DEFAULT NOW() | |

### `users`
Admin/staff accounts for the platform.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | varchar | PK, DEFAULT gen_random_uuid() | UUID primary key |
| tenant_id | integer | FK → tenants.id (SET NULL) | Parent tenant |
| username | text | NOT NULL, UNIQUE | Login username |
| password | text | NOT NULL | bcrypt-hashed password |
| role | text | NOT NULL, DEFAULT 'admin' | User role |
| branch_id | integer | FK → branches.id (SET NULL) | Assigned branch |
| created_at | timestamp | NOT NULL, DEFAULT NOW() | |
| updated_at | timestamp | NOT NULL, DEFAULT NOW() | |

### `leads`
Patient/prospect records from assessment submissions.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | serial | PK | Lead ID |
| tenant_id | integer | FK → tenants.id (SET NULL) | Parent tenant |
| full_name | text | NOT NULL | Patient name |
| email | text | NOT NULL | Email address |
| phone | text | NOT NULL | Phone number |
| age | integer | | Patient age |
| gender | text | | Male/Female |
| hair_condition | text | | Condition description |
| severity | text | | mild/moderate/severe |
| duration | text | | Hair loss duration |
| areas_affected | text | | Affected scalp areas |
| diet | text | | Dietary information |
| stress_level | text | | Stress level |
| sleep_hours | text | | Sleep duration |
| medical_history | text | | Medical background |
| current_treatments | text | | Current treatments |
| preferred_date | text | | Preferred visit date |
| preferred_time | text | | Preferred visit time |
| address | text | | Home address |
| city | text | | City |
| state | text | | State |
| pincode | text | | Postal code |
| notes | text | | Internal notes |
| hair_score | integer | | Hair health score (0-100) |
| source | text | DEFAULT 'website' | Lead source |
| branch_id | integer | FK → branches.id (SET NULL) | Assigned branch |
| photo_analysis | jsonb | | AI photo analysis results |
| consent | boolean | NOT NULL, DEFAULT false | Privacy consent |
| status | text | NOT NULL, DEFAULT 'new' | Lead status |
| created_at | timestamp | NOT NULL, DEFAULT NOW() | |
| updated_at | timestamp | NOT NULL, DEFAULT NOW() | |
| deleted_at | timestamp | | Soft delete timestamp |

**Indexes:**
- `leads_tenant_phone_idx` (UNIQUE) on (tenant_id, phone)
- `leads_status_idx` on (status)
- `leads_source_idx` on (source)
- `leads_created_at_idx` on (created_at)
- `leads_email_idx` on (email)

### `appointments`
Scheduled visits for patients.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | serial | PK | |
| tenant_id | integer | FK → tenants.id | |
| lead_id | integer | NOT NULL, FK → leads.id (CASCADE) | Associated patient |
| type | text | NOT NULL, DEFAULT 'home_visit' | home_visit/clinic_visit/video_call |
| scheduled_date | text | | Visit date |
| scheduled_time | text | | Visit time |
| technician_name | text | | Assigned technician |
| status | text | NOT NULL, DEFAULT 'scheduled' | Appointment status |
| notes | text | | Internal notes |
| branch_id | integer | FK → branches.id (SET NULL) | Branch location |
| created_at | timestamp | NOT NULL | |
| updated_at | timestamp | NOT NULL | |

**Indexes:** `appointments_lead_id_idx`, `appointments_status_idx`

### `doctor_reviews`
Clinical reviews and prescriptions.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | serial | PK | |
| tenant_id | integer | FK → tenants.id | |
| lead_id | integer | NOT NULL, FK → leads.id (CASCADE) | Patient |
| doctor_name | text | | Reviewing doctor |
| diagnosis | text | | Clinical diagnosis |
| prescription | text | | Prescribed treatment |
| treatment_plan | text | | Treatment plan name |
| treatment_plan_id | integer | FK → treatment_plans.id (SET NULL) | Plan reference |
| review_status | text | NOT NULL, DEFAULT 'pending' | pending/in_review/completed |
| created_at | timestamp | NOT NULL | |
| updated_at | timestamp | NOT NULL | |

**Indexes:** `doctor_reviews_lead_id_idx`, `doctor_reviews_status_idx`

### `parcels`
Treatment package shipments.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | serial | PK | |
| tenant_id | integer | FK → tenants.id | |
| lead_id | integer | NOT NULL, FK → leads.id (CASCADE) | Patient |
| tracking_number | text | | Shipping tracking number |
| courier_name | text | | Courier service |
| delivery_status | text | NOT NULL, DEFAULT 'processing' | Delivery status |
| created_at | timestamp | NOT NULL | |
| updated_at | timestamp | NOT NULL | |

**Indexes:** `parcels_lead_id_idx`

### `treatment_plans`
Available treatment packages.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | serial | PK | |
| tenant_id | integer | FK → tenants.id | |
| name | text | NOT NULL | Plan name |
| description | text | NOT NULL | Plan description |
| duration_months | integer | NOT NULL | Treatment duration |
| price | integer | NOT NULL | Price in INR |
| features | text[] | NOT NULL | Feature list (array) |
| recommended_for | text | | Target condition |
| popularity_rank | integer | NOT NULL, DEFAULT 0 | Display ordering |
| created_at | timestamp | NOT NULL | |
| updated_at | timestamp | NOT NULL | |

### `notifications`
Patient notification records.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | serial | PK | |
| tenant_id | integer | FK → tenants.id | |
| lead_id | integer | NOT NULL, FK → leads.id (CASCADE) | Patient |
| type | text | NOT NULL, DEFAULT 'email' | email/sms/whatsapp/push |
| template_name | text | NOT NULL | Notification template |
| status | text | NOT NULL, DEFAULT 'queued' | Delivery status |
| content | text | | Notification content |
| sent_at | timestamp | | When sent |
| read_at | timestamp | | When read |
| created_at | timestamp | NOT NULL | |
| updated_at | timestamp | NOT NULL | |

**Indexes:** `notifications_lead_id_idx`

### `follow_ups`
Scheduled follow-up actions.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | serial | PK | |
| tenant_id | integer | FK → tenants.id | |
| lead_id | integer | NOT NULL, FK → leads.id (CASCADE) | Patient |
| scheduled_date | text | NOT NULL | Follow-up date |
| type | text | NOT NULL, DEFAULT 'check_in' | Follow-up type |
| notes | text | | Notes |
| status | text | NOT NULL, DEFAULT 'pending' | Status |
| completed_at | timestamp | | Completion timestamp |
| created_at | timestamp | NOT NULL | |
| updated_at | timestamp | NOT NULL | |

**Indexes:** `follow_ups_lead_id_idx`

### `testimonials`
Patient reviews and video testimonials.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | serial | PK | |
| tenant_id | integer | FK → tenants.id | |
| name | text | NOT NULL | Patient name |
| age | integer | | Patient age |
| gender | text | | Gender |
| condition | text | NOT NULL | Hair condition |
| quote | text | NOT NULL | Testimonial text |
| rating | integer | NOT NULL, DEFAULT 5 | Rating (1-5) |
| video_url | text | | Video link |
| featured | boolean | NOT NULL, DEFAULT false | Featured flag |
| created_at | timestamp | NOT NULL | |
| updated_at | timestamp | NOT NULL | |
| deleted_at | timestamp | | Soft delete |

### `articles`
Knowledge base content.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | serial | PK | |
| tenant_id | integer | FK → tenants.id | |
| title | text | NOT NULL | Article title |
| slug | text | NOT NULL, UNIQUE | URL slug |
| excerpt | text | NOT NULL | Short description |
| content | text | NOT NULL | Full HTML content |
| category | text | NOT NULL | Category |
| author | text | | Author name |
| read_time | integer | NOT NULL, DEFAULT 5 | Reading time (minutes) |
| published | boolean | NOT NULL, DEFAULT true | Published flag |
| featured | boolean | NOT NULL, DEFAULT false | Featured flag |
| created_at | timestamp | NOT NULL | |
| updated_at | timestamp | NOT NULL | |
| deleted_at | timestamp | | Soft delete |

### `faqs`
Frequently asked questions.

### `products`
Hair care product catalog.

### `contact_submissions`
Website contact form submissions.

### `revoked_tokens`
JWT token blacklist for logout support.

### `otp_codes`
One-time passwords for patient authentication.

### `login_lockouts`
Failed login attempt tracking for brute-force protection.

### `audit_logs`
Comprehensive admin action audit trail.

### `subscriptions`
Tenant subscription management for SaaS billing.

### `plans`
Available SaaS subscription plans.

### `conversations` / `messages`
AI chat conversation storage.

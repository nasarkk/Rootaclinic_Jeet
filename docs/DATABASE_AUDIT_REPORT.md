# Database Audit Report

## Current Database State

**ORM**: Drizzle ORM with PostgreSQL
**Schema location**: `shared/schema.ts` + `shared/models/chat.ts`
**Total tables**: 14
**Total columns**: ~130
**Migrations directory**: Does not exist (using `db:push` for schema sync)
**Seed files**: None (seeding embedded in `server/routes.ts` via `seedDatabase()` function called on startup)

---

## Table-by-Table Analysis

### Table 1: `users`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | varchar (UUID) | PK, default gen_random_uuid() | None |
| username | text | NOT NULL, UNIQUE | None |
| password | text | NOT NULL | Stored as plaintext — no hashing |

**Purpose**: Intended for user authentication
**Status**: Schema exists but table is unused by any route or middleware
**Issues**: Passwords stored in plaintext. Table is dead code — no route reads from or writes to it in production.
**Risk Level**: Medium (dead code, plaintext passwords if ever used)

---

### Table 2: `leads`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | serial | PK | None |
| fullName | text | NOT NULL | No index |
| email | text | NOT NULL | No index, no uniqueness constraint |
| phone | text | NOT NULL | No index despite being used for patient lookup |
| age | integer | nullable | None |
| gender | text | nullable | None |
| hairCondition | text | nullable | None |
| severity | text | nullable | No enum constraint |
| duration | text | nullable | None |
| areasAffected | text | nullable | None |
| diet | text | nullable | None |
| stressLevel | text | nullable | None |
| sleepHours | text | nullable | Should be integer |
| medicalHistory | text | nullable | None |
| currentTreatments | text | nullable | None |
| preferredDate | text | nullable | Should be date type |
| preferredTime | text | nullable | None |
| address | text | nullable | None |
| notes | text | nullable | None |
| hairScore | integer | nullable | None |
| source | text | default 'website' | No index despite analytics queries |
| photoAnalysis | jsonb | nullable | Unstructured — no schema validation |
| status | text | NOT NULL, default 'new' | No index despite being primary filter |
| createdAt | timestamp | NOT NULL, default NOW | No index despite time-series queries |

**Purpose**: Core entity — stores assessment form submissions
**Issues**:
- No indexes on `phone`, `status`, `source`, `createdAt` — all queried frequently
- `email` has no uniqueness constraint — duplicates possible
- `phone` lookup (patient dashboard) is a sequential scan
- `sleepHours` stored as text instead of integer
- `preferredDate` stored as text instead of date
- `status` is free text — should be enum or check constraint
- Serves double duty as both marketing lead AND patient record
**Risk Level**: High
**Missing Indexes**: phone, status, source, createdAt, email

---

### Table 3: `testimonials`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | serial | PK | None |
| name | text | NOT NULL | None |
| age | integer | nullable | None |
| gender | text | nullable | None |
| condition | text | NOT NULL | None |
| quote | text | NOT NULL | None |
| rating | integer | NOT NULL, default 5 | No min/max constraint |
| videoUrl | text | nullable | None |
| featured | boolean | NOT NULL, default false | None |
| createdAt | timestamp | NOT NULL, default NOW | None |

**Purpose**: Patient testimonials displayed on website
**Issues**: Minor — `rating` has no check constraint (could be negative or >5)
**Risk Level**: Low

---

### Table 4: `articles`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | serial | PK | None |
| title | text | NOT NULL | None |
| slug | text | NOT NULL, UNIQUE | Good — properly constrained |
| excerpt | text | NOT NULL | None |
| content | text | NOT NULL | No length limit |
| category | text | NOT NULL | No index |
| author | text | nullable | Free text, not linked to users/doctors |
| readTime | integer | NOT NULL, default 5 | None |
| published | boolean | NOT NULL, default true | None |
| featured | boolean | NOT NULL, default false | None |
| createdAt | timestamp | NOT NULL, default NOW | None |

**Purpose**: Knowledge hub / blog articles
**Issues**: Minor — `category` not indexed, `author` is free text
**Risk Level**: Low

---

### Table 5: `faqs`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | serial | PK | None |
| question | text | NOT NULL | None |
| answer | text | NOT NULL | None |
| category | text | NOT NULL | None |
| sortOrder | integer | NOT NULL, default 0 | None |

**Purpose**: Frequently asked questions
**Issues**: None significant
**Risk Level**: Low

---

### Table 6: `contact_submissions`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | serial | PK | None |
| name | text | NOT NULL | None |
| email | text | NOT NULL | No validation |
| phone | text | nullable | None |
| message | text | NOT NULL | None |
| createdAt | timestamp | NOT NULL, default NOW | None |

**Purpose**: Contact form submissions
**Issues**: None significant
**Risk Level**: Low

---

### Table 7: `appointments`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | serial | PK | None |
| leadId | integer | NOT NULL | No FK constraint to leads table |
| type | text | NOT NULL, default 'home_visit' | None |
| scheduledDate | text | nullable | Should be date type |
| scheduledTime | text | nullable | None |
| technicianName | text | nullable | Free text, not linked to technicians table |
| status | text | NOT NULL, default 'scheduled' | No index |
| notes | text | nullable | None |
| createdAt | timestamp | NOT NULL, default NOW | None |

**Purpose**: Appointment scheduling
**Issues**:
- `leadId` has no foreign key constraint — orphan records possible
- `scheduledDate` stored as text — cannot do date range queries efficiently
- `technicianName` is free text — not normalized
- No index on `leadId`, `status`, `scheduledDate`
**Risk Level**: Medium
**Missing Indexes**: leadId, status, scheduledDate

---

### Table 8: `doctor_reviews`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | serial | PK | None |
| leadId | integer | NOT NULL | No FK constraint |
| doctorName | text | nullable | Free text, not normalized |
| diagnosis | text | nullable | Medical data — no encryption |
| prescription | text | nullable | Medical data — no encryption |
| treatmentPlan | text | nullable | Free text description |
| treatmentPlanId | integer | nullable | No FK constraint to treatment_plans |
| reviewStatus | text | NOT NULL, default 'pending' | None |
| createdAt | timestamp | NOT NULL, default NOW | None |

**Purpose**: Doctor consultation records
**Issues**:
- Contains medical data (diagnosis, prescription) stored as plaintext
- No FK constraints on `leadId` or `treatmentPlanId`
- `doctorName` is free text — cannot track doctor performance
- No index on `leadId`, `reviewStatus`
**Risk Level**: High (medical data handling)
**Missing Indexes**: leadId, reviewStatus, treatmentPlanId

---

### Table 9: `parcels`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | serial | PK | None |
| leadId | integer | NOT NULL | No FK constraint |
| trackingNumber | text | nullable | No uniqueness constraint |
| courierName | text | nullable | None |
| deliveryStatus | text | NOT NULL, default 'processing' | None |
| createdAt | timestamp | NOT NULL, default NOW | None |

**Purpose**: Treatment kit delivery tracking
**Issues**: No FK on `leadId`, tracking number not unique
**Risk Level**: Low

---

### Table 10: `treatment_plans`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | serial | PK | None |
| name | text | NOT NULL | None |
| description | text | NOT NULL | None |
| durationMonths | integer | NOT NULL | None |
| price | integer | NOT NULL | Stored in smallest unit? No currency field |
| features | text[] | NOT NULL | Array type — limited queryability |
| recommendedFor | text | nullable | None |
| popularityRank | integer | NOT NULL, default 0 | None |
| createdAt | timestamp | NOT NULL, default NOW | None |

**Purpose**: Treatment plan catalog
**Issues**: Minor — no currency indicator, `price` semantics unclear (rupees? paise?)
**Risk Level**: Low

---

### Table 11: `notifications`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | serial | PK | None |
| leadId | integer | NOT NULL | No FK constraint |
| type | text | NOT NULL, default 'email' | None |
| templateName | text | NOT NULL | None |
| status | text | NOT NULL, default 'queued' | None |
| content | text | nullable | None |
| sentAt | timestamp | nullable | None |
| createdAt | timestamp | NOT NULL, default NOW | None |

**Purpose**: Notification records (no actual delivery)
**Issues**: Records intent only — no delivery mechanism exists
**Risk Level**: Medium (false sense of notification capability)

---

### Table 12: `follow_ups`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | serial | PK | None |
| leadId | integer | NOT NULL | No FK constraint |
| scheduledDate | text | NOT NULL | Should be date type |
| type | text | NOT NULL, default 'check_in' | None |
| notes | text | nullable | None |
| status | text | NOT NULL, default 'pending' | None |
| completedAt | timestamp | nullable | None |
| createdAt | timestamp | NOT NULL, default NOW | None |

**Purpose**: Follow-up task tracking
**Issues**: `scheduledDate` as text prevents date queries
**Risk Level**: Low

---

### Table 13: `conversations`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | serial | PK | None |
| title | text | NOT NULL | None |
| createdAt | timestamp | NOT NULL, default NOW | None |

**Purpose**: AI chat conversation containers
**Issues**: None — simple and appropriate
**Risk Level**: Low

---

### Table 14: `messages`

| Column | Type | Constraints | Issues |
|--------|------|------------|--------|
| id | serial | PK | None |
| conversationId | integer | NOT NULL, FK to conversations.id, CASCADE delete | Proper FK — only one in entire schema |
| role | text | NOT NULL | None |
| content | text | NOT NULL | None |
| createdAt | timestamp | NOT NULL, default NOW | None |

**Purpose**: AI chat messages
**Issues**: None — well-structured with proper FK
**Risk Level**: Low

---

## Database-Wide Issues

### 1. Foreign Key Integrity
- **1 of 6** logical foreign keys is actually enforced (messages → conversations)
- 5 tables reference `leads.id` via `leadId` column with NO FK constraint
- `doctor_reviews.treatmentPlanId` references `treatment_plans.id` with NO FK constraint
- **Orphan record risk**: Deleting a lead leaves orphaned appointments, reviews, parcels, notifications, and follow-ups

### 2. Indexing
- **Zero custom indexes** beyond auto-generated primary keys and the `articles.slug` unique constraint
- Frequently-queried columns (`leads.phone`, `leads.status`, `leads.source`, `appointments.leadId`, `doctor_reviews.leadId`) have no indexes
- All list queries are sequential scans

### 3. Data Types
- Dates stored as `text` in 3 tables (appointments.scheduledDate, follow_ups.scheduledDate, leads.preferredDate)
- No date range queries possible without casting
- `leads.sleepHours` stored as text instead of integer

### 4. Soft Delete
- **Not implemented** on any table
- DELETE operations are permanent and unrecoverable
- No `deletedAt` columns anywhere

### 5. Audit Columns
- Only `createdAt` exists — no `updatedAt` column on any table
- No `createdBy` or `updatedBy` columns
- Cannot track when or by whom records were modified

### 6. Data Normalization
- Doctor names are free text across `doctor_reviews`
- Technician names are free text across `appointments`
- No lookup tables for: statuses, types, sources, categories

### 7. Medical Data
- Diagnosis and prescription data stored as unencrypted plaintext
- No column-level encryption
- No data classification markers

---

## Is This Database Enterprise-Grade?

**No.**

Reasons:
1. Missing foreign key constraints on 5 of 6 relationships
2. Zero custom indexes — every query is a sequential scan
3. No audit trail (missing updatedAt, createdBy, updatedBy)
4. No soft delete — permanent data loss on delete
5. Dates stored as strings — prevents date arithmetic and range queries
6. Medical data (diagnosis, prescriptions) stored as unencrypted plaintext
7. No enum/check constraints on status fields
8. Passwords stored as plaintext in users table
9. No data retention or archival strategy
10. Only 14 tables for an operation that requires 40+

**Database Maturity**: Prototype / Early MVP

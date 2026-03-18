# Role & Permission Model

## Platform Roles

### 1. Super Admin (`super_admin`)

The highest-privilege role with full platform access.

**Permissions:**
- All admin operations
- All clinical operations
- All operational operations
- User management (create, update roles, change passwords)
- Branch management (create, update)
- Billing and subscription management
- Audit log access
- Treatment plan management
- Content management (articles, testimonials, FAQs)

### 2. Admin (`admin`)

Clinic administrator with broad management access.

**Permissions:**
- Lead management (view, update status, delete)
- Appointment management
- Contact submission viewing
- Clinical review management
- Analytics and reporting
- Audit log access
- Content management
- Treatment plan management

**Restrictions:**
- Cannot manage users
- Cannot manage branches
- Cannot access billing

### 3. Doctor (`doctor`)

Clinical staff focused on patient care.

**Permissions:**
- View leads and patient data
- Create and update doctor reviews
- View appointments
- Access clinical data

**Restrictions:**
- Cannot manage leads (create, delete, bulk update)
- Cannot manage users, branches, or billing
- Cannot manage content or treatment plans

### 4. Sales (`sales`)

Sales team for lead management.

**Permissions:**
- View and search leads
- Update lead status
- Create and manage appointments
- View and manage follow-ups
- View and create notifications
- Export leads to CSV
- Bulk update lead status

**Restrictions:**
- Cannot access clinical data (doctor reviews)
- Cannot manage users, branches, or billing
- Cannot manage content

### 5. Marketing (`marketing`)

Marketing team for analytics and reporting.

**Permissions:**
- View leads
- Update lead status
- Create appointments
- View follow-ups and notifications
- Export leads to CSV

**Restrictions:**
- Cannot access clinical data
- Cannot manage users, branches, or billing
- Cannot manage content

### 6. Technician (`technician`)

Field staff for at-home visits.

**Permissions:**
- View leads
- Update lead status
- View and update appointments
- View follow-ups and notifications

**Restrictions:**
- Cannot access clinical reviews
- Cannot manage users, branches, or billing
- Cannot manage content

### 7. Finance (`finance`)

Finance team for billing oversight.

**Permissions:**
- View leads (operational access)
- View appointments
- View follow-ups and notifications

**Restrictions:**
- Cannot modify clinical data
- Cannot manage users or branches
- Cannot manage content

### 8. Support (`support`)

Customer support staff.

**Permissions:**
- View and search leads
- Update lead status
- Create and manage appointments
- View and manage follow-ups
- View and create notifications
- Export leads to CSV

**Restrictions:**
- Cannot access clinical data
- Cannot manage users, branches, or billing
- Cannot manage content

### 9. Patient (implicit role via OTP auth)

Patients access their own data through a separate authentication mechanism.

**Permissions:**
- View own appointments
- View own doctor reviews
- View own parcels/deliveries
- View own notifications (mark as read)
- View own follow-ups
- Request callbacks

**Restrictions:**
- Cannot view other patients' data
- Cannot access admin features
- Cannot modify any records

## Role Groups in Code

```typescript
const adminRoles = ["super_admin", "admin"];
const clinicalRoles = ["super_admin", "admin", "doctor"];
const operationalRoles = ["super_admin", "admin", "sales", "support"];
```

## Permission Matrix

| Operation | super_admin | admin | doctor | sales | marketing | technician | finance | support | patient |
|-----------|:-----------:|:-----:|:------:|:-----:|:---------:|:----------:|:-------:|:-------:|:-------:|
| View leads | Y | Y | Y | Y | Y | Y | Y | Y | Own only |
| Update lead status | Y | Y | - | Y | Y | Y | - | Y | - |
| Delete lead | Y | Y | - | - | - | - | - | - | - |
| Bulk update leads | Y | Y | - | Y | Y | Y | - | Y | - |
| Export leads CSV | Y | Y | - | Y | Y | Y | - | Y | - |
| Create appointment | Y | Y | - | Y | Y | Y | - | Y | - |
| Update appointment | Y | Y | - | Y | Y | Y | - | Y | - |
| Create review | Y | Y | Y | - | - | - | - | - | - |
| Update review | Y | Y | Y | - | - | - | - | - | - |
| View analytics | Y | Y | - | - | - | - | - | - | - |
| View contact forms | Y | Y | - | - | - | - | - | - | - |
| Manage users | Y | - | - | - | - | - | - | - | - |
| Manage branches | Y | - | - | - | - | - | - | - | - |
| Manage billing | Y | - | - | - | - | - | - | - | - |
| View audit logs | Y | Y | - | - | - | - | - | - | - |
| Manage content | Y | Y | - | - | - | - | - | - | - |
| Manage plans | Y | Y | - | - | - | - | - | - | - |

## Authentication Mechanisms

### Admin/Staff Authentication
- Username + password login at `POST /api/admin/login`
- JWT access token (24h expiry) + refresh token (7d expiry)
- Login lockout after 5 failed attempts (15-minute lockout)
- Token revocation on logout

### Patient Authentication
- Phone number + OTP verification
- OTP sent via SMS (Twilio)
- 6-digit code, 5-minute expiry, max 3 attempts
- Patient JWT token with embedded `leadId`
- Supports both Bearer token and `x-patient-token` header

## Multi-Tenant Isolation

- All data queries include `tenantId` filtering from the JWT token
- Users can only see data belonging to their tenant
- Branch assignments scope user access within a tenant
- Super admin operations are tenant-scoped

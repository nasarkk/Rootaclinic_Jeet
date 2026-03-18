# API Reference

## Base URL

All API endpoints are prefixed with `/api/`.

## Authentication

Most admin endpoints require a JWT Bearer token in the `Authorization` header:
```
Authorization: Bearer <access_token>
```

Patient endpoints accept either a Bearer token or `x-patient-token` header.

---

## Public Endpoints

### Health Check
```
GET /health
Response: { status: "ok", timestamp: number }
```

### Lead Submission
```
POST /api/leads
Rate Limit: 5 req / 15 min
Body: {
  fullName: string (required, 2-200 chars),
  email: string (required, valid email),
  phone: string (required, valid phone),
  age?: number (0-120),
  gender?: string,
  hairCondition?: string,
  severity?: string,
  duration?: string,
  areasAffected?: string,
  diet?: string,
  stressLevel?: string,
  sleepHours?: string,
  medicalHistory?: string,
  currentTreatments?: string,
  preferredDate?: string,
  preferredTime?: string,
  address?: string,
  city?: string,
  state?: string,
  pincode?: string,
  notes?: string,
  hairScore?: number (0-100),
  source?: string,
  branchId?: number,
  consent?: boolean
}
Response: 201 { id, fullName, hairScore, status, createdAt }
Errors: 400 (validation), 409 (duplicate phone)
```

### Testimonials
```
GET /api/testimonials
Query: featured=true (optional)
Response: Array<Testimonial>
```

### Articles
```
GET /api/articles
Query: category (optional)
Response: Array<Article>

GET /api/articles/:slug
Response: Article
Errors: 404 (not found)
```

### FAQs
```
GET /api/faqs
Query: category (optional, e.g., "pricing", "at_home", "how_it_works", "transplant")
Response: Array<Faq>
```

### Products
```
GET /api/products
Query: category (optional, e.g., "serum", "shampoo", "supplement", "oil", "treatment", "kit")
Response: Array<Product>
```

### Contact Form
```
POST /api/contact
Rate Limit: 5 req / 15 min
Body: {
  name: string (required, 2-200 chars),
  email: string (required, valid email),
  phone?: string,
  message: string (required, 5-5000 chars)
}
Response: 201 ContactSubmission
```

### Treatment Plans
```
GET /api/treatment-plans
Response: Array<TreatmentPlan>
```

---

## Authentication Endpoints

### Admin Login
```
POST /api/admin/login
Rate Limit: 10 req / 15 min
Body: { username: string, password: string }
Response: {
  success: true,
  accessToken: string,
  refreshToken: string,
  user: { id, username, role }
}
Errors: 401 (invalid credentials), 429 (locked out)
```

### Token Refresh
```
POST /api/admin/refresh
Body: { refreshToken: string }
Response: { accessToken: string }
Errors: 401 (expired/invalid)
```

### Logout
```
POST /api/admin/logout
Auth: Required
Response: { success: true }
```

### Current User
```
GET /api/admin/me
Auth: Required
Response: { user: JwtPayload }
```

### Patient OTP
```
POST /api/patient/otp/send
Body: { phone: string }
Response: { success: true, message: string }

POST /api/patient/otp/verify
Body: { phone: string, code: string }
Response: { success: true, token: string, leadId: number }
```

---

## Admin Endpoints

All admin endpoints require authentication and appropriate role permissions.

### Lead Management

```
GET /api/admin/leads
Auth: Operational roles
Query: status, search, branchId, page, limit
Response: PaginatedResult<Lead>

GET /api/admin/leads/export
Auth: Operational roles
Query: status, branchId, startDate, endDate
Response: CSV file download

PATCH /api/admin/leads/:id
Auth: Operational roles
Body: { status: "new"|"contacted"|"scheduled"|"completed"|"cancelled", note?: string }
Response: Lead

PATCH /api/admin/leads/bulk
Auth: Operational roles
Body: { updates: Array<{ id: number, status: string }> } (max 100)
Response: { success: true, updatedCount: number }

DELETE /api/admin/leads/:id
Auth: Admin roles
Response: { success: true }
```

### Dashboard Stats

```
GET /api/admin/stats
Auth: Admin roles
Response: { total, newToday, avgScore, byStatus: Record<string, number> }

GET /api/admin/action-counts
Auth: Admin roles
Response: { newLeads, overdueFollowUps, pendingReviews }
```

### Appointments

```
POST /api/admin/appointments
Auth: Operational roles
Body: InsertAppointment
Response: 201 Appointment

GET /api/admin/appointments
Auth: Operational roles
Query: leadId, branchId, page, limit
Response: PaginatedResult<Appointment>

PATCH /api/admin/appointments/:id
Auth: Operational roles
Body: Partial<InsertAppointment>
Response: Appointment
```

### Doctor Reviews

```
POST /api/admin/reviews
Auth: Clinical roles
Body: InsertDoctorReview
Response: 201 DoctorReview

GET /api/admin/reviews
Auth: Clinical roles
Query: leadId, page, limit
Response: PaginatedResult<DoctorReview>

PATCH /api/admin/reviews/:id
Auth: Clinical roles
Body: Partial<InsertDoctorReview>
Response: DoctorReview
```

### Parcels

```
POST /api/admin/parcels
Auth: Operational roles
Body: InsertParcel
Response: 201 Parcel

GET /api/admin/parcels
Auth: Operational roles
Query: leadId, page, limit
Response: PaginatedResult<Parcel>

PATCH /api/admin/parcels/:id
Auth: Operational roles
Body: Partial<InsertParcel>
Response: Parcel
```

### Notifications

```
GET /api/admin/notifications
Auth: Operational roles
Query: leadId, page, limit
Response: PaginatedResult<Notification>

POST /api/admin/notifications
Auth: Operational roles
Body: InsertNotification
Response: 201 Notification
```

### Follow-Ups

```
GET /api/admin/follow-ups
Auth: Operational roles
Query: leadId, page, limit
Response: PaginatedResult<FollowUp>

POST /api/admin/follow-ups
Auth: Operational roles
Body: InsertFollowUp
Response: 201 FollowUp

PATCH /api/admin/follow-ups/:id
Auth: Operational roles
Body: Partial<InsertFollowUp>
Response: FollowUp
```

### Analytics

```
GET /api/admin/analytics
Auth: Admin roles
Query: startDate, endDate, branchId
Response: {
  dailyLeads: Array<{ date, count }>,
  scoreDistribution: Array<{ range, count }>,
  conversionFunnel: Array<{ stage, count }>,
  sourceBreakdown: Array<{ source, count }>
}
```

### Content Management

```
POST /api/admin/testimonials
PATCH /api/admin/testimonials/:id
DELETE /api/admin/testimonials/:id
Auth: Admin roles

POST /api/admin/articles
PATCH /api/admin/articles/:id
DELETE /api/admin/articles/:id
Auth: Admin roles

POST /api/admin/treatment-plans
PATCH /api/admin/treatment-plans/:id
Auth: Admin roles
```

### Branch Management

```
GET /api/admin/branches
Auth: Any authenticated
Response: Array<Branch>

POST /api/admin/branches
Auth: Super Admin only
Body: InsertBranch
Response: 201 Branch

PATCH /api/admin/branches/:id
Auth: Super Admin only
Body: Partial<InsertBranch>
Response: Branch
```

### User Management

```
GET /api/admin/users
Auth: Super Admin only
Query: page, limit
Response: PaginatedResult<User> (password excluded)

POST /api/admin/users
Auth: Super Admin only
Body: { username, password, role, branchId? }
Response: 201 User (password excluded)

PATCH /api/admin/users/:id
Auth: Super Admin only
Body: { role?, isActive? }
Response: User

POST /api/admin/users/:id/change-password
Auth: Self or Super Admin
Body: { newPassword: string (min 8 chars) }
Response: { success: true }
```

### Audit Logs

```
GET /api/admin/audit-logs
Auth: Super Admin or Admin
Query: action, tableName, username, startDate, endDate, page, limit
Response: PaginatedResult<AuditLog>
```

### Contact Submissions

```
GET /api/admin/contact-submissions
Auth: Admin roles
Query: page, limit
Response: PaginatedResult<ContactSubmission>
```

---

## Patient Endpoints

All patient endpoints require patient authentication (OTP or admin token).

```
GET /api/patient/:leadId/appointments
GET /api/patient/:leadId/reviews
GET /api/patient/:leadId/parcels
GET /api/patient/:leadId/notifications
PATCH /api/patient/:leadId/notifications/:id/read
GET /api/patient/:leadId/follow-ups
POST /api/patient/:leadId/request-callback
```

---

## Billing Endpoints

```
GET /api/billing/subscription
Auth: Super Admin
Response: Subscription details

GET /api/billing/plans
Auth: Any authenticated
Response: Array<Plan>

POST /api/billing/create-checkout
Auth: Super Admin
Body: { planId: number }
Response: { url: string } (Stripe checkout URL)

POST /api/billing/webhook
No Auth (Stripe signature verification)
```

---

## AI Endpoints

```
POST /api/analyze-photo
Auth: Required
Rate Limit: 10 req / 15 min
Body: { image: string (base64), hairCondition?: string, severity?: string }
Response: {
  hairDensity: string,
  thinningAreas: string[],
  scalpCondition: string,
  observations: string[],
  recommendedFocusAreas: string[],
  overallAssessment: string
}
```

---

## Pagination Format

All paginated responses follow this structure:
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

Query parameters: `page` (default 1), `limit` (default 20, max 100)

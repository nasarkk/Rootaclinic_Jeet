# System Flow Diagrams

## 1. Patient Journey (End-to-End)

```
┌─────────────────────────────────────────────────────────────────┐
│                      PATIENT JOURNEY                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────┐    ┌──────────┐    ┌───────────┐    ┌──────────┐ │
│  │ Website │───→│Assessment│───→│Lead Created│───→│  Welcome  │ │
│  │ Visit   │    │   Form   │    │(hair score)│    │  Email    │ │
│  └─────────┘    └──────────┘    └───────────┘    └──────────┘ │
│                                       │                        │
│                                       ▼                        │
│  ┌─────────┐    ┌──────────┐    ┌───────────┐                 │
│  │  Sales  │───→│ Schedule │───→│Home Visit  │                 │
│  │ Contact │    │ Appoint. │    │by Technic. │                 │
│  └─────────┘    └──────────┘    └───────────┘                 │
│                                       │                        │
│                                       ▼                        │
│  ┌─────────┐    ┌──────────┐    ┌───────────┐                 │
│  │ Sample  │───→│ Doctor   │───→│ Treatment  │                 │
│  │Collected│    │ Review   │    │Plan Assign.│                 │
│  └─────────┘    └──────────┘    └───────────┘                 │
│                                       │                        │
│                                       ▼                        │
│  ┌─────────┐    ┌──────────┐    ┌───────────┐                 │
│  │ Parcel  │───→│ Product  │───→│  Patient   │                 │
│  │ Shipped │    │ Delivered│    │ Treatment  │                 │
│  └─────────┘    └──────────┘    └───────────┘                 │
│                                       │                        │
│                                       ▼                        │
│  ┌─────────┐    ┌──────────┐    ┌───────────┐                 │
│  │Follow-Up│───→│ Progress │───→│ Completed  │                 │
│  │ Checks  │    │ Review   │    │ or Renew   │                 │
│  └─────────┘    └──────────┘    └───────────┘                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 2. Lead Status Lifecycle

```
                    ┌─────────┐
                    │   NEW   │ ← Assessment submitted
                    └────┬────┘
                         │
                         ▼
                  ┌──────────────┐
                  │  CONTACTED   │ ← Sales team outreach
                  └──────┬───────┘
                         │
                         ▼
                  ┌──────────────┐
                  │  SCHEDULED   │ ← Appointment booked
                  └──────┬───────┘
                         │
              ┌──────────┴──────────┐
              ▼                     ▼
       ┌──────────┐          ┌───────────┐
       │COMPLETED │          │ CANCELLED │
       └──────────┘          └───────────┘
```

## 3. Appointment Workflow

```
┌──────────┐     ┌───────────┐     ┌─────────────┐     ┌───────────┐
│SCHEDULED │────→│ CONFIRMED │────→│ IN_PROGRESS │────→│ COMPLETED │
└──────────┘     └───────────┘     └─────────────┘     └───────────┘
      │                                                       │
      │                                                       ▼
      │                                              ┌────────────────┐
      └──────────────────────────────────────────────→│   CANCELLED    │
                                                      └────────────────┘

Triggers:
  SCHEDULED → Notification: "appointment_scheduled"
  COMPLETED → Notification: "appointment_completed"
  COMPLETED → Creates pending doctor review
```

## 4. Doctor Review Workflow

```
┌─────────┐     ┌───────────┐     ┌───────────┐
│ PENDING │────→│ IN_REVIEW │────→│ COMPLETED │
└─────────┘     └───────────┘     └───────────┘
                                        │
                                        ▼
                              ┌──────────────────┐
                              │ Patient Notified  │
                              │ Review Email Sent  │
                              │ Treatment Assigned │
                              └──────────────────┘
```

## 5. Parcel Delivery Flow

```
┌────────────┐     ┌────────┐     ┌─────────┐     ┌───────────┐     ┌───────────┐
│ PROCESSING │────→│ PACKED │────→│ SHIPPED │────→│ IN_TRANSIT│────→│ DELIVERED │
└────────────┘     └────────┘     └─────────┘     └───────────┘     └───────────┘
                                       │                                   │
                                       ▼                            ┌──────┴──────┐
                              ┌──────────────┐                      │   RETURNED  │
                              │  Notification │                      └─────────────┘
                              │  Tracking Info│
                              └──────────────┘
```

## 6. Authentication Flow (Admin)

```
┌────────┐     ┌──────────┐     ┌───────────┐     ┌──────────────┐
│ Login  │────→│ Check    │────→│ Verify    │────→│ Generate     │
│ Form   │     │ Lockout  │     │ Password  │     │ JWT Tokens   │
└────────┘     └──────────┘     └───────────┘     └──────────────┘
                    │                 │                    │
                    ▼                 ▼                    ▼
              ┌──────────┐    ┌───────────┐     ┌──────────────┐
              │ 429:     │    │ 401:      │     │ Access Token │
              │ Locked   │    │ Invalid   │     │ (24h) +      │
              │ 15 min   │    │ Record    │     │ Refresh (7d) │
              └──────────┘    │ Failed    │     └──────────────┘
                              │ Attempt   │
                              └───────────┘
```

## 7. Authentication Flow (Patient OTP)

```
┌────────┐     ┌──────────┐     ┌───────────┐     ┌──────────────┐
│ Phone  │────→│ Generate │────→│ Send OTP  │────→│ Patient      │
│ Number │     │ 6-digit  │     │ via SMS   │     │ Enters Code  │
└────────┘     │ OTP      │     │ (Twilio)  │     └──────┬───────┘
               └──────────┘     └───────────┘            │
                                                         ▼
                                               ┌──────────────────┐
                                               │ Verify OTP       │
                                               │ (5 min, 3 tries) │
                                               └────────┬─────────┘
                                                        │
                                              ┌─────────┴─────────┐
                                              ▼                   ▼
                                    ┌──────────────┐    ┌───────────────┐
                                    │ JWT Patient  │    │ 401: Invalid  │
                                    │ Token Issued │    │ or Expired    │
                                    └──────────────┘    └───────────────┘
```

## 8. Notification System Flow

```
┌─────────────────────────────────────────────────────────┐
│                  NOTIFICATION TRIGGERS                   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Lead Created ──────→ "welcome" notification            │
│  Appointment Set ───→ "appointment_scheduled"           │
│  Appointment Done ──→ "appointment_completed"           │
│  Review Ready ──────→ "review_ready"                    │
│  Parcel Shipped ────→ "treatment_shipped"               │
│  Follow-Up Set ─────→ "follow_up_scheduled"             │
│  Callback Request ──→ "callback_requested"              │
│                                                         │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
              ┌──────────────────┐
              │ Create Notif.    │
              │ (queued status)  │
              └────────┬─────────┘
                       │
            ┌──────────┴──────────┐
            ▼                     ▼
    ┌──────────────┐     ┌──────────────┐
    │ Send Email   │     │ Send SMS     │
    │ (SendGrid)   │     │ (Twilio)     │
    └──────────────┘     └──────────────┘
```

## 9. Multi-Tenant Data Flow

```
┌─────────────────────────────────────────────────────────┐
│                   TENANT ISOLATION                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  HTTP Request                                           │
│       │                                                 │
│       ▼                                                 │
│  JWT Token ──→ Extract tenantId                         │
│       │                                                 │
│       ▼                                                 │
│  Storage Layer ──→ Add WHERE tenant_id = :tenantId      │
│       │              to ALL queries                     │
│       ▼                                                 │
│  PostgreSQL ──→ Returns only tenant's data              │
│                                                         │
│  Tenant A: leads, appointments, reviews, parcels...     │
│  Tenant B: leads, appointments, reviews, parcels...     │
│  (Fully isolated, same database)                        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 10. Request Processing Pipeline

```
HTTP Request
    │
    ▼
┌──────────┐  ┌──────┐  ┌────────────┐  ┌──────────┐  ┌──────────┐
│ Helmet   │→│ CORS │→│ Rate Limit │→│ Body     │→│ Request  │
│ Headers  │  │      │  │ (100/15m)  │  │ Parser   │  │ Logger   │
└──────────┘  └──────┘  └────────────┘  └──────────┘  └──────────┘
                                                            │
    ┌───────────────────────────────────────────────────────┘
    │
    ▼
┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐
│ Route    │→│ Auth     │→│ Validate │→│ Sanitize │
│ Match    │  │ Check    │  │ (Zod)    │  │ HTML     │
└──────────┘  └──────────┘  └──────────┘  └──────────┘
                                               │
    ┌──────────────────────────────────────────┘
    │
    ▼
┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐
│ Storage  │→│ Audit    │→│ Auto     │→│ Response │
│ Layer    │  │ Log      │  │ Notify   │  │ JSON     │
└──────────┘  └──────────┘  └──────────┘  └──────────┘
```

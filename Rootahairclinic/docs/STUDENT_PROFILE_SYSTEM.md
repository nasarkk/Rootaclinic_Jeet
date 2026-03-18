# Patient Profile System

## Overview

This platform manages patient (lead) profiles rather than student profiles. Each patient's profile captures comprehensive health data, treatment history, and interaction records.

## Patient Profile Structure

### Personal Information
- Full name, email, phone, age, gender
- Address: street address, city, state, pincode
- Source: how they found the clinic (website, Google ads, Facebook, referral, etc.)

### Hair Health Assessment
- **Hair condition**: Type of hair loss (Male Pattern Baldness, Alopecia Areata, etc.)
- **Severity**: mild, moderate, severe
- **Duration**: How long the condition has persisted
- **Areas affected**: crown, temples, frontal, overall
- **Hair health score**: 0-100 numerical score

### Lifestyle Factors
- Diet type (vegetarian, non-vegetarian, vegan, mixed)
- Stress level (low, moderate, high, very_high)
- Sleep hours
- Medical history
- Current treatments being used

### AI Photo Analysis
- Stored as JSONB in the `photo_analysis` column
- Contains: hair density assessment, thinning areas, scalp condition, observations, recommended focus areas, overall assessment

## Patient Journey Tracking

Each patient profile is linked to:

1. **Appointments** (1 to many)
   - Home visits, clinic visits, video calls
   - Scheduled dates, technician assignments
   - Status progression tracking

2. **Doctor Reviews** (1 to many)
   - Clinical diagnosis
   - Prescriptions
   - Treatment plan assignments
   - Review status tracking

3. **Parcels** (1 to many)
   - Treatment kit shipments
   - Tracking numbers, courier details
   - Delivery status

4. **Notifications** (1 to many)
   - Email, SMS, WhatsApp notifications
   - Delivery and read status
   - Template-based messaging

5. **Follow-Ups** (1 to many)
   - Scheduled check-ins
   - Treatment reviews
   - Callback requests

## Patient Self-Service Portal

Patients access their dashboard via OTP authentication:

### Available Features
- View upcoming and past appointments
- Read doctor reviews and prescriptions
- Track parcel deliveries
- View notifications and mark as read
- View follow-up schedules
- Request callbacks

### Authentication Flow
1. Patient provides registered phone number
2. 6-digit OTP is generated and sent via SMS
3. OTP is valid for 5 minutes with max 3 verification attempts
4. On successful verification, a patient JWT token is issued
5. Token includes `leadId` for data access scoping

### Data Access Control
- Patient tokens only allow access to their own data
- Each API call verifies `leadId` matches the token
- Admin users bypass patient ownership checks
- Unauthorized access returns 403 Forbidden

## Patient Status Lifecycle

```
new          → Initial assessment received
contacted    → Sales team has reached out
scheduled    → Appointment has been booked
completed    → Treatment cycle finished
cancelled    → Patient opted out
```

## Hair Health Scoring

The hair health score (0-100) is categorized as:
- **Severe (0-39)**: Significant hair loss requiring intensive treatment
- **High Risk (40-59)**: Active hair loss needing prompt intervention
- **Moderate (60-79)**: Early signs, preventive treatment recommended
- **Mild (80-100)**: Minimal concerns, maintenance care

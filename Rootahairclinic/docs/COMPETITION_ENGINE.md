# Treatment & Patient Journey Engine

## Overview

This platform does not have a competition system. Instead, it operates a **Patient Treatment Lifecycle Engine** that manages the end-to-end journey from initial assessment to treatment completion.

## Patient Journey Lifecycle

### Lifecycle Stages

```
1. ASSESSMENT          Patient submits hair health assessment form
2. LEAD CREATED        Lead record created with hair score
3. CONTACTED           Sales team reaches out to patient
4. APPOINTMENT         Home visit / clinic visit / video call scheduled
5. SAMPLE COLLECTION   Technician collects hair/scalp samples
6. DOCTOR REVIEW       Doctor analyzes samples, creates diagnosis
7. TREATMENT PLAN      Personalized plan assigned
8. PARCEL SHIPPED      Treatment kit prepared and shipped
9. TREATMENT ACTIVE    Patient follows prescribed treatment
10. FOLLOW-UP          Regular check-ins and progress tracking
11. COMPLETED          Treatment cycle finished
```

### Lead Status Flow

```
new → contacted → scheduled → completed
                            → cancelled
```

### Appointment Status Flow

```
scheduled → confirmed → in_progress → completed
                                    → cancelled
```

### Doctor Review Status Flow

```
pending → in_review → completed
```

### Parcel Delivery Status Flow

```
processing → packed → shipped → in_transit → delivered
                                            → returned
```

### Follow-Up Status Flow

```
pending → completed
        → missed
        → rescheduled
```

## How Patients Register

1. Patient visits the website and completes the assessment form at `/assessment`
2. Form collects: personal info, hair condition, severity, duration, areas affected, diet, stress level, sleep hours, medical history, current treatments
3. Hair health score is calculated (0-100 scale)
4. Lead record is created in the database
5. Welcome notification is auto-generated
6. Confirmation email is sent (if SendGrid is configured)
7. Patient appears in the admin dashboard as a "new" lead

## How Assessments Are Processed

1. Admin/sales team reviews new leads in the dashboard
2. Lead status is updated to "contacted"
3. An appointment is scheduled (home visit, clinic visit, or video call)
4. Patient receives appointment notification
5. Technician conducts the at-home assessment
6. Samples are collected and sent for analysis

## How Doctor Reviews Work

1. After appointment completion, a doctor review is created
2. Doctor provides: diagnosis, prescription, treatment plan
3. Treatment plan is linked from the predefined plans
4. Review status progresses: pending → in_review → completed
5. Patient receives notification when review is ready
6. Patient can view diagnosis in their dashboard

## How Treatment Delivery Works

1. Once a treatment plan is assigned, a parcel record is created
2. Treatment products are packed and shipped
3. Tracking number and courier details are recorded
4. Patient receives shipping notification with tracking info
5. Delivery status updates: processing → packed → shipped → in_transit → delivered

## How Follow-Ups Are Managed

1. Follow-ups are scheduled for ongoing patient monitoring
2. Types: check-in, treatment review, feedback, payment reminder
3. Overdue follow-ups are tracked in admin action counts
4. Patients can request callbacks from their dashboard
5. Follow-ups can be rescheduled if missed

## How the Patient Dashboard Works

1. Patient authenticates via OTP sent to their registered phone
2. Dashboard shows: appointments, doctor reviews, parcels, notifications, follow-ups
3. Patients can only access their own data (verified by lead ID)
4. Admin users can access any patient's data
5. Patients can request callbacks and view treatment progress

## Analytics & Reporting

The admin analytics system provides:
- **Daily lead trends**: Lead creation over time
- **Score distribution**: Severity breakdown (Severe, High Risk, Moderate, Mild)
- **Conversion funnel**: Lead status progression rates
- **Source breakdown**: Where leads originate (website, Google ads, referral, etc.)
- **Action counts**: New leads, overdue follow-ups, pending reviews

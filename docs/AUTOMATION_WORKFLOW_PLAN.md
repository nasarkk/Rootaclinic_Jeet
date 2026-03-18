# Automation Workflow Plan — Roota Hair Clinic CRM

## 1. Lead Lifecycle Automations

### 1.1 New Lead Welcome Sequence
```
TRIGGER: Lead created (any source)
├── T+0min:  Assign to available sales agent (round-robin by city/zone)
├── T+0min:  Create audit log entry
├── T+5min:  Send WhatsApp welcome message with clinic intro
├── T+5min:  Send email confirmation with assessment summary
├── T+1hr:   IF status still "new" → Notify assigned agent (push + SMS)
├── T+4hr:   IF status still "new" → Send second WhatsApp with FAQ link
├── T+24hr:  IF status still "new" → Escalate to sales manager
├── T+72hr:  IF status still "new" → Mark as "unresponsive", add to retarget audience
└── T+7days: IF status still "unresponsive" → Final follow-up attempt, then archive
```

### 1.2 Lead Qualification Flow
```
TRIGGER: Lead status changed to "contacted"
├── IF hair_score < 40 → Auto-set priority = "high", recommend immediate consultation
├── IF hair_score 40-70 → Auto-set priority = "medium", standard flow
├── IF hair_score > 70 → Auto-set priority = "low", education-first approach
└── Create sales_pipeline entry with estimated deal value based on severity
```

### 1.3 Lead Aging Alerts
```
TRIGGER: Cron job runs every 4 hours
├── Leads in "contacted" for >48h without activity → Alert agent
├── Leads in "qualified" for >72h without consultation → Alert manager
├── Leads in "consultation_scheduled" with past date → Check if completed or missed
└── Leads with no activity in 14 days → Move to "dormant", trigger re-engagement
```

## 2. Appointment Automations

### 2.1 Appointment Scheduled
```
TRIGGER: Appointment created
├── T+0:     Assign nearest available technician (by area + capacity)
├── T+0:     Send patient confirmation (WhatsApp + SMS)
├── T+0:     Block technician calendar slot
├── T-24hr:  Send patient reminder with preparation instructions
├── T-24hr:  Send technician briefing with patient summary
├── T-2hr:   Send patient "we're coming" notification
├── T-2hr:   Push route info to technician
└── T-30min: Final confirmation to both parties
```

### 2.2 Appointment Completed
```
TRIGGER: Appointment status → "completed"
├── T+0:     Update lead/patient status
├── T+0:     Queue doctor review (auto-assign based on specialization)
├── T+0:     Notify doctor of new case
├── T+1hr:   Send patient satisfaction survey
├── T+24hr:  Send patient "next steps" message
├── T+48hr:  IF doctor review not started → Nudge doctor
└── T+72hr:  IF doctor review not started → Escalate to admin
```

### 2.3 Appointment Missed
```
TRIGGER: Appointment time passed + no "completed" status
├── T+30min: Auto-call patient to check
├── T+1hr:   IF no contact → Mark as "missed"
├── T+1hr:   Release technician calendar slot
├── T+2hr:   Send reschedule invitation
├── T+24hr:  IF no reschedule → Notify sales agent
└── T+72hr:  IF no reschedule → Add to follow-up queue
```

## 3. Doctor Review Automations

### 3.1 Review Completed
```
TRIGGER: Doctor review status → "completed"
├── T+0:     Auto-generate treatment plan recommendation
├── T+0:     Create notification for patient ("Your results are ready")
├── T+0:     Notify sales agent to present treatment options
├── T+0:     Generate patient-facing summary report
├── T+1hr:   Send WhatsApp with diagnosis summary + CTA to view full report
└── T+24hr:  IF patient hasn't viewed report → Reminder
```

### 3.2 Additional Info Requested
```
TRIGGER: Doctor requests additional information
├── T+0:     Notify technician to schedule follow-up visit
├── T+0:     Notify patient about additional assessment needed
├── T+1hr:   Create new appointment slot for sample collection
└── T+48hr:  IF no response → Escalate
```

## 4. Payment & Billing Automations

### 4.1 Treatment Plan Accepted
```
TRIGGER: Patient accepts treatment plan
├── T+0:     Generate invoice
├── T+0:     IF EMI selected → Generate EMI schedule
├── T+0:     Send payment link (WhatsApp + Email)
├── T+24hr:  IF no payment → First payment reminder
├── T+48hr:  IF no payment → Second reminder with urgency
├── T+72hr:  IF no payment → Sales agent follow-up call
└── T+7days: IF no payment → Offer limited-time discount or pause
```

### 4.2 Payment Received
```
TRIGGER: Payment completed
├── T+0:     Update invoice status
├── T+0:     Send payment confirmation receipt
├── T+0:     Reserve inventory items from treatment kit
├── T+0:     Trigger parcel/dispatch process
├── T+0:     Create treatment timeline with milestone dates
├── T+0:     Generate referral code for patient
└── T+1hr:   Send "treatment journey begins" welcome pack
```

### 4.3 EMI Management
```
TRIGGER: Cron job daily at 9am
├── EMI due in 3 days → Send reminder (WhatsApp + SMS)
├── EMI due today → Send payment link
├── EMI overdue 1 day → Send gentle reminder
├── EMI overdue 3 days → Send firm reminder
├── EMI overdue 7 days → Notify finance team
├── EMI overdue 14 days → Sales agent intervention
└── EMI overdue 30 days → Escalate to management, consider treatment pause
```

## 5. Treatment Delivery Automations

### 5.1 Parcel Dispatched
```
TRIGGER: Parcel created with tracking number
├── T+0:     Send tracking info to patient (WhatsApp)
├── T+0:     Deduct items from inventory
├── T+0:     Update dispatch log
├── Daily:   Auto-check courier API for delivery status
├── Delivered: Send "how to use" instructions
├── Delivered: Schedule first treatment follow-up (T+30 days)
└── Failed:  Alert operations team, contact patient for alternate address
```

### 5.2 Treatment Milestones
```
TRIGGER: Days since treatment start
├── Day 7:   Check-in message, "any concerns?" prompt
├── Day 30:  First progress check — request selfie photos
├── Day 60:  Second progress check — schedule video call with doctor
├── Day 90:  Major milestone — before/after comparison, satisfaction survey
├── Day 150: Pre-completion check — discuss continuation/upgrade options
├── Day 180: Treatment completion — generate final progress report
└── Day 180: Trigger retention campaign
```

## 6. Retention & Re-engagement Automations

### 6.1 Treatment Ending
```
TRIGGER: Treatment plan ending in 30 days
├── T-30d:   Send "your journey so far" progress summary
├── T-21d:   Present continuation/upgrade options with limited-time pricing
├── T-14d:   Sales agent follow-up call
├── T-7d:    Final renewal reminder
├── T-3d:    Last chance offer
├── T+0:     Treatment complete — thank you message
├── T+7d:    IF no renewal → Re-engagement email with testimonials
└── T+30d:   IF no renewal → Dormant flag, add to quarterly re-engagement
```

### 6.2 Churn Prevention
```
TRIGGER: Cron job weekly
├── No login/activity 30 days → "We miss you" message
├── No login/activity 60 days → Doctor follow-up recommendation
├── No login/activity 90 days → Mark as "at-risk", sales intervention
├── Negative survey response → Immediate customer support escalation
└── Missed 2+ follow-ups → Flag for retention team review
```

## 7. Referral Program Automations

```
TRIGGER: Payment completed (first-time patient)
├── T+7d:    Generate unique referral code
├── T+7d:    Send referral program introduction
├── T+30d:   Remind about referral program if unused
└── Referral code used + converted:
    ├── Notify referrer: "Your friend signed up!"
    ├── Apply reward to referrer account
    ├── Send reward confirmation
    └── Track referral source on new lead
```

## 8. Inventory Automations

```
TRIGGER: Stock level check (daily)
├── Stock at reorder level → Auto-generate purchase suggestion
├── Stock below 50% of reorder → Alert procurement team
├── Stock at zero → Block dispatch for affected kits, alert operations
├── Items expiring in 30 days → Flag for priority use
├── Items expiring in 7 days → Alert for disposal/donation decision
└── Items expired → Auto-quarantine, deduct from available stock
```

## 9. Compliance & Audit Automations

```
TRIGGER: Various
├── Any data modification → Create audit log entry (who, what, when, old/new values)
├── Patient data accessed → Log access with purpose
├── Consent form signed → Store immutable record with hash
├── Doctor prescription created → Version control, require digital signature
├── Data export requested → Log request, require admin approval
├── Failed login attempts (5+) → Lock account, alert security
└── Monthly: Generate compliance report (consent coverage, audit gaps)
```

## 10. Notification Channel Strategy

| Event Type | WhatsApp | SMS | Email | Push | In-App |
|-----------|:--------:|:---:|:-----:|:----:|:------:|
| Welcome/Confirmation | Y | Y | Y | - | Y |
| Appointment Reminder | Y | Y | - | Y | Y |
| Doctor Review Ready | Y | - | Y | Y | Y |
| Payment Reminder | Y | Y | Y | - | Y |
| Delivery Update | Y | Y | - | Y | Y |
| Progress Check-in | Y | - | Y | - | Y |
| Retention/Offers | Y | - | Y | - | - |
| Emergency/Complication | Y | Y | Y | Y | Y |

# Healthcare Business Model Analysis — Roota Hair Clinic

## 1. End-to-End Patient Lifecycle

```
AWARENESS → INTEREST → LEAD CAPTURE → CONSULTATION → DIAGNOSIS → TREATMENT PLAN → PAYMENT → TREATMENT → FOLLOW-UP → RETENTION → REFERRAL
    |            |            |              |              |              |              |          |           |            |           |
  Ads/SEO    Website      Assessment     At-Home Visit   Doctor Review   Plan Assign    EMI/Pay   Parcel      Check-in    Re-order    Reward
  Social     Content       Form          Technician      Lab Analysis    Pricing        Gateway   Delivery    Progress    Upsell      Program
  Referral   Knowledge    WhatsApp       Sample Collection               Consent        Invoice   Treatment   Complication Loyalty
```

### Stage Definitions

| Stage | Trigger | Owner | System State | Duration |
|-------|---------|-------|-------------|----------|
| Awareness | Ad impression, organic search, referral | Marketing | N/A | Ongoing |
| Interest | Page visit, content engagement | Marketing | Tracked via GA4/Meta Pixel | 1-7 days |
| Lead Capture | Assessment form, WhatsApp, contact form | Sales | `leads.status = "new"` | Immediate |
| Consultation Scheduled | Sales follow-up, self-booking | Sales/Ops | `appointments.status = "scheduled"` | 1-3 days |
| Home Visit | Technician dispatched | Operations | `appointments.status = "in_progress"` | 30-45 min |
| Diagnosis | Doctor reviews samples/photos | Doctor | `doctorReviews.reviewStatus = "pending" → "completed"` | 1-3 days |
| Treatment Plan | Doctor assigns plan | Doctor | `doctorReviews.treatmentPlanId` linked | Same day |
| Payment | Patient accepts plan, pays | Finance | Invoice generated, payment recorded | 1-7 days |
| Treatment Delivery | Parcel shipped | Operations | `parcels.deliveryStatus = "shipped"` | 3-7 days |
| Active Treatment | Patient using treatment | Patient/Doctor | Follow-ups scheduled | 3-12 months |
| Follow-Up | Scheduled check-ins | Operations/Doctor | `followUps.status = "pending" → "completed"` | Monthly |
| Retention | Re-order, plan renewal | Sales/Marketing | Retention campaign triggered | Ongoing |
| Referral | Patient refers others | Marketing | Referral code tracked | Ongoing |

## 2. Revenue Drivers

| Driver | Current State | Opportunity |
|--------|--------------|-------------|
| Treatment plan sales | 4 plans (Essential/Advanced/Premium/Transplant) | EMI options, bundled packages, family plans |
| At-home visit fees | Currently free (lead magnet) | Premium express visits, multi-visit packages |
| Hair transplant procedures | Single offering | Tiered pricing (FUE/FUT/Scalp Micro), financing |
| Product sales | Bundled in plans | Standalone product store, subscription refills |
| Follow-up consultations | Included in plan | Paid standalone consultations, second opinions |
| Referral revenue | Not implemented | Commission-based referral program |

## 3. Marketing Acquisition Funnel

```
TRAFFIC SOURCES                    ENGAGEMENT               CONVERSION
├── Meta Ads (Facebook/Instagram)  ├── Homepage              ├── Assessment Form
├── Google Ads (Search/Display)    ├── Hair Loss Pages       ├── WhatsApp Chat
├── Organic SEO                    ├── Results Gallery       ├── Contact Form
├── YouTube                        ├── Knowledge Hub         ├── Phone Call
├── WhatsApp Marketing             ├── Pricing Page          └── AI Chat → Form
├── Referral Program               └── Dr. Ritesh Profile
└── Clinic Walk-ins
```

### Current Gaps
- No UTM parameter tracking on lead capture
- No campaign-level ROI calculation
- No multi-touch attribution model
- No retargeting audience segmentation
- No WhatsApp broadcast/drip campaigns
- No referral tracking system

## 4. Operational Pain Points

| Pain Point | Impact | Priority |
|-----------|--------|----------|
| No automated follow-up reminders | Patients drop off post-diagnosis | Critical |
| Manual lead assignment | Slow response time, missed leads | Critical |
| No payment/billing system | Revenue tracking is manual | Critical |
| No technician scheduling optimization | Inefficient route planning, double-booking risk | High |
| No inventory tracking | Treatment kit stockouts, expired products | High |
| No doctor performance metrics | Cannot measure case success rates | Medium |
| No multi-location support | Cannot scale to new cities | Medium |
| Single admin password auth | Security risk, no audit trail per user | High |
| No consent form versioning | Compliance risk | Medium |

## 5. Automation Opportunities

| Process | Current | Automated |
|---------|---------|-----------|
| Lead follow-up | Manual call/WhatsApp | Auto SMS/WhatsApp at 1h, 24h, 72h if no response |
| Appointment reminders | None | Auto SMS/email 24h and 2h before visit |
| Post-visit follow-up | Manual | Auto trigger doctor review request after home visit |
| Treatment delivery | Manual parcel creation | Auto-generate shipping label on plan acceptance |
| Payment reminders | None | Auto reminder for EMI due dates |
| Progress check-ins | Manual scheduling | Auto-scheduled at treatment milestones |
| Retention campaigns | None | Auto trigger at 30 days before plan expiry |
| Referral rewards | Not implemented | Auto credit on successful referral conversion |
| Lead aging alerts | None | Alert sales team when lead untouched for 48h |

## 6. Operational Risks

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Patient data breach | Medium | Critical | Encryption, access logs, role-based visibility |
| Treatment complication | Low | High | Complication logging, escalation protocol, consent records |
| Technician no-show | Medium | High | Backup technician pool, real-time availability tracking |
| Payment dispute | Medium | Medium | Digital consent, treatment photo evidence, refund policy |
| Regulatory non-compliance | Low | Critical | Medical disclaimers, consent versioning, audit trail |
| Stock expiry | Medium | Medium | Expiry tracking, FIFO inventory management |

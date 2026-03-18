# Roota Hair Clinic - Complete Page & Tab Directory

**Purpose:** This document lists every page and admin tab in the Roota Hair Clinic website, what it does, and why it exists. Share this with your team to understand the full scope of the platform.

---

## Website Purpose

Roota Hair Clinic's website serves as a **complete digital healthcare platform** with three core goals:

1. **Patient Acquisition** - Attract patients through educational content, build trust with results/testimonials, and convert them via the free hair assessment form
2. **Patient Management** - Give patients a dashboard to track their treatment journey (appointments, doctor reviews, treatment deliveries, notifications)
3. **Clinic Operations** - Give your staff a full CRM and operations dashboard to manage leads, schedule visits, coordinate doctors, track deliveries, and analyze business performance

The website replaces the need for separate tools for your CRM, appointment scheduling, patient communication, content management, and analytics.

---

## PART 1: PUBLIC PAGES (What Patients See)

### 1. Homepage (`/`)
**Purpose:** The main landing page and first impression. Designed to convert visitors into leads.

**What's on it:**
- Hero section with rotating banners highlighting experience, doctors, and services
- "Book Free Hair Assessment" call-to-action button
- Trust indicators: "Dermatologist Reviewed", "10,000+ Assessments", "Privacy First"
- How It Works overview (4-step process)
- Clinic vs At-Home comparison
- Patient testimonials and video testimonials
- FAQ section
- Final call-to-action to book assessment

**Why it matters:** This is where most patients land first. Every element is designed to build trust and drive them toward booking a free assessment.

---

### 2. How It Works (`/how-it-works`)
**Purpose:** Explains the complete patient journey in 4 clear steps.

**The 4 steps:**
1. **Register Online** (2 min) - Fill the assessment form
2. **Home Visit** (30 min) - Technician visits for scalp analysis and sample collection
3. **Doctor Review** (24-48 hrs) - Dermatologist reviews data and creates treatment plan
4. **Treatment Delivery** - Personalized treatment kit delivered to doorstep

**Why it matters:** Removes uncertainty. Patients who understand the process are more likely to sign up.

---

### 3. At-Home Service (`/at-home`)
**Purpose:** Dedicated page explaining the at-home visit experience in detail.

**What's on it:**
- Hero with "Book Your Home Visit" button
- How the home visit works (step-by-step)
- Safety protocols and professional standards
- Equipment and technology used
- Privacy assurances

**Why it matters:** The at-home service is your key differentiator. This page builds confidence in the quality and safety of home visits.

---

### 4. Assessment Form (`/assessment`)
**Purpose:** The main lead generation form. This is where patients sign up for a free hair assessment.

**How it works (4 steps):**
1. **Basic Info** - Name, email, phone, age, gender
2. **Hair Condition** - Type of hair loss, severity, duration, areas affected
3. **Lifestyle** - Diet, stress level, sleep, medical history, current treatments
4. **Schedule** - Preferred date/time, address (city, state, pincode), consent checkbox

**What happens after submission:**
- Hair Health Score is calculated and shown with a celebration screen
- Lead is created in the admin system
- Patient is redirected to their dashboard
- Confirmation email sent (if SendGrid is configured)
- Staff alert email sent (if SendGrid is configured)

**Why it matters:** This is your primary conversion point. Every marketing effort drives patients here.

---

### 5. Results Gallery (`/results`)
**Purpose:** Showcase real patient before-and-after transformations.

**What's on it:**
- Photo gallery with before/after images
- Category filters: All Results, Male (11), Female (6), Transplant (4)
- Lightbox viewer for closer look
- Case studies with treatment details

**Why it matters:** Visual proof of results is the most powerful trust builder for hair treatment patients.

---

### 6. Science of Hair Health (`/science`)
**Purpose:** Educational page about hair biology and treatment approaches.

**What's on it:**
- The Hair Growth Cycle (Anagen, Catagen, Telogen phases)
- How DHT causes hair loss
- Nutrition's role in hair health
- Clinical treatment approaches
- Medical disclaimer

**Why it matters:** Positions Roota as a science-backed, medically credible clinic. Educates patients so they make informed decisions.

---

### 7. Knowledge Hub (`/knowledge`)
**Purpose:** Blog and article section for SEO and patient education.

**What's on it:**
- Searchable article listing
- Category filters: All, Hair Loss, Treatment, Nutrition, Lifestyle, Science
- Article cards with read time estimates
- Individual article pages (`/knowledge/:slug`)

**Why it matters:** Drives organic search traffic (SEO), establishes authority, and educates patients between visits.

---

### 8. About Us (`/about`)
**Purpose:** Company story, mission, vision, and team introduction.

**What's on it:**
- Our Mission and Our Vision sections
- Team member profiles
- Contact form for inquiries
- Clinic values and approach

**Why it matters:** Builds personal connection and trust. Patients want to know who they're trusting with their health.

---

### 9. Our Doctors (`/doctors`)
**Purpose:** Showcase the medical team's credentials and expertise.

**What's on it:**
- Team photo
- Individual doctor profiles with qualifications
- Medical review process explanation
- Support staff introduction

**Why it matters:** In healthcare, the credibility of your doctors directly drives patient confidence.

---

### 10. Dr. Ritesh Profile (`/dr-ritesh`)
**Purpose:** Dedicated profile page for the lead surgeon and founder.

**What's on it:**
- Professional photo with experience badge (22 years)
- Qualifications: MBBS, DVD
- Expertise: FUE, FUT hair transplant, PRP therapy, advanced trichology
- "Book Consultation" and "Call Now" buttons

**Why it matters:** Personal branding for the founder builds trust and differentiates from competitor clinics.

---

### 11. Treatment Plans & Pricing (`/pricing`)
**Purpose:** Transparent pricing for all treatment options.

**Available plans:**
| Plan | Price | Duration | For |
|:---|:---|:---|:---|
| Advanced Restoration | Rs 12,999 | 6 months | Moderate hair loss |
| Premium Complete | Rs 24,999 | 12 months | Significant hair loss |
| Basic Care | Rs 4,999 | 3 months | Early-stage concerns |
| Custom Plan | Contact Us | Varies | Specific conditions |

**Why it matters:** Transparent pricing removes a major barrier. Patients can self-select the right plan before even speaking to your team.

---

### 12. Shop (`/shop`)
**Purpose:** E-commerce page for hair care products recommended by your doctors.

**Product categories:** Serums, Shampoo & Conditioner, Supplements, Hair Oils, Treatments, Kits & Combos

**What's on it:**
- Product cards with images, pricing, badges (Bestseller, Sale)
- Category filter buttons
- Product descriptions
- Enquiry via WhatsApp

**Why it matters:** Additional revenue stream. Patients can purchase recommended products between treatment visits.

---

### 13. Hair Loss Pages (Category Landing Pages)

| Page | URL | Purpose |
|:---|:---|:---|
| Male Hair Loss | `/hair-loss/male` | Norwood scale stages, male pattern baldness causes, treatment options for men |
| Female Hair Loss | `/hair-loss/female` | Ludwig classification, hormonal causes, life-stage considerations for women |
| Children's Hair Loss | `/hair-loss/kids` | Common pediatric conditions, gentle treatment approaches, parent guidance |
| Hair & Scalp Diseases | `/hair-diseases` | 10 conditions (Alopecia Areata, Psoriasis, Dermatitis, etc.) with symptoms and treatments |
| Hair Transplant | `/hair-transplant` | FUE vs FUT comparison, procedure details, candidacy criteria |

**Why it matters:** These pages serve two purposes: (1) SEO - patients searching "male hair loss treatment in Mumbai" can find your site, and (2) Education - patients learn about their specific condition before booking.

---

### 14. Patient Dashboard (`/dashboard`)
**Purpose:** Personal portal for patients to track their entire treatment journey.

**How to access:** Patients enter their phone number and verify via OTP (one-time password).

**What patients can see:**
- Welcome card with "What Happens Next" guidance (for new patients)
- Upcoming appointments (home visits, clinic visits, video calls)
- Doctor reviews with diagnosis and prescription
- Treatment plan details with pricing
- Delivery tracking for treatment parcels
- Notifications (email/SMS history)
- Follow-up schedule
- "Request Callback" button

**Why it matters:** Gives patients visibility into their treatment progress without calling the clinic. Reduces support calls and improves patient satisfaction.

---

### 15. Legal Pages

| Page | URL | Purpose |
|:---|:---|:---|
| Privacy Policy | `/privacy` | Data collection, usage, and protection policies |
| Terms of Service | `/terms` | Service description, patient responsibilities, liability |

**Why it matters:** Legal compliance. Required for any healthcare platform handling personal and health data.

---

## PART 2: ADMIN DASHBOARD (What Your Staff Uses)

**Access:** Go to `/admin`, log in with username + password.

The admin dashboard has a **left sidebar** with tabs organized into 6 groups. Different staff roles see different tabs based on their access level.

---

### Admin Tab 1: Dashboard (Overview)
**Purpose:** Bird's-eye view of clinic operations.

**What you see:**
- Total leads, new today, pending appointments, conversion rate
- **Action Required alerts** - Clickable banner showing new leads needing attention, overdue follow-ups, and pending doctor reviews
- Quick stats and trends

**Who uses it:** All staff (everyone sees the overview)

---

### Admin Tab 2: Leads
**Purpose:** The core CRM. Manage every patient from first contact to conversion.

**Features:**
- Full list of all leads with status, source, and date
- **Status tracking:** New, Contacted, Scheduled, Completed, Converted, Lost
- **Search and filter** by status, source, branch, date range
- **Bulk operations** - Select multiple leads and update status at once
- **CSV export** - Download leads as a spreadsheet
- **Expandable timeline** - Click any lead to see their full history (appointments, reviews, parcels, notifications, follow-ups)
- **Soft delete** - Remove leads with confirmation (recoverable)

**Who uses it:** Sales, Support, Admin, Super Admin (Doctors and Finance see read-only)

---

### Admin Tab 3: Appointments
**Purpose:** Schedule and manage all patient visits.

**Types of appointments:**
- Home Visit - Technician goes to patient's home
- Clinic Visit - Patient comes to the clinic
- Video Call - Remote consultation

**Features:**
- Create appointments linked to leads
- Assign technician names
- Track status: Scheduled, Completed, Cancelled, No-show
- Filter by branch
- CSV export

**Who uses it:** Sales, Technicians, Admin

---

### Admin Tab 4: Doctor Reviews
**Purpose:** Medical evaluations after sample collection.

**Features:**
- Create reviews linked to leads
- Record diagnosis, prescription, and recommended treatment plan
- Link to treatment plan from the plans database
- Track review status: Pending, In Progress, Completed
- **PDF export** - Generate printable review documents with clinic branding

**Who uses it:** Doctors, Admin

---

### Admin Tab 5: Parcels / Delivery
**Purpose:** Track treatment kit shipments to patients.

**Features:**
- Create delivery entries linked to leads
- Record tracking number and courier name
- Track delivery status: Processing, Shipped, Delivered, Returned

**Who uses it:** Technicians, Admin

---

### Admin Tab 6: Notifications
**Purpose:** View and create patient communications.

**Features:**
- See all notifications sent to patients (email, SMS)
- Create manual notifications
- Track notification status: Queued, Sent, Delivered, Failed

**Who uses it:** Support, Admin

---

### Admin Tab 7: Follow-ups
**Purpose:** Schedule and track post-treatment check-ins.

**Types:**
- Check-in - Regular status check
- Treatment Review - Review how treatment is working
- Callback - Patient requested a callback
- Appointment - Schedule a visit

**Features:**
- Create follow-ups linked to leads
- Track status: Pending, Completed, Missed
- Mark as completed with timestamp

**Who uses it:** Doctors, Sales, Support, Admin

---

### Admin Tab 8: Analytics
**Purpose:** Visual business intelligence and performance tracking.

**Charts and data:**
- **Lead Trends** - Area chart showing lead volume over time
- **Source Distribution** - Pie chart showing where leads come from (website, referral, social media, etc.)
- **Status Breakdown** - Bar chart showing lead pipeline stages
- **Date range filtering** - Analyze specific time periods
- **Branch filtering** - Compare performance across locations

**Who uses it:** Admin, Sales, Marketing, Finance, Doctors

---

### Admin Tab 9: Testimonials
**Purpose:** Manage patient testimonials shown on the website.

**Features:**
- Add new testimonials with patient name, quote, and rating
- Support for video URLs (YouTube, Instagram)
- Edit or delete existing testimonials
- Soft delete (recoverable)

**Who uses it:** Marketing, Admin

---

### Admin Tab 10: Articles (Knowledge Hub)
**Purpose:** Manage blog content shown on the Knowledge Hub page.

**Features:**
- Create articles with title, content, category, and slug
- Set read time estimates
- Publish/unpublish articles
- Edit or delete

**Who uses it:** Marketing, Admin

---

### Admin Tab 11: Treatment Plans
**Purpose:** Define the treatment packages and pricing shown on the website.

**Features:**
- Create plans with name, description, duration, price
- Define features list for each plan
- Set recommended conditions
- Manage popularity ranking

**Who uses it:** Admin, Doctors

---

### Admin Tab 12: User Management (Super Admin Only)
**Purpose:** Manage staff accounts and access.

**Features:**
- Create new staff accounts with username, password, and role
- Assign staff to specific branches
- Edit roles and permissions
- Change passwords
- Available roles: Super Admin, Admin, Doctor, Sales, Marketing, Technician, Finance, Support

**Who uses it:** Super Admin only

---

### Admin Tab 13: Branch Management (Super Admin Only)
**Purpose:** Manage clinic locations.

**Default branches:** Mumbai HQ, Delhi NCR, Bangalore

**Features:**
- Add new branches (name, city, state, address, phone, email)
- Activate/deactivate branches
- All data (leads, appointments) can be filtered by branch

**Who uses it:** Super Admin only

---

### Admin Tab 14: Audit Logs (Super Admin / Admin)
**Purpose:** Complete activity trail for accountability and compliance.

**What's logged:**
- Every create, update, and delete action
- Who did it (username)
- When it happened
- What changed (before and after values in JSON)
- IP address and request ID

**Features:**
- Filter by action type, table name, username, and date range
- Expandable rows showing the full diff of what changed

**Who uses it:** Super Admin, Admin

---

### Admin Tab 15: Contact Submissions
**Purpose:** View messages submitted through the website's contact form.

**Who uses it:** Admin, Support

---

### Admin Tab 16: Billing (Super Admin Only)
**Purpose:** Manage the clinic's subscription plan (SaaS billing).

**Features:**
- View current subscription status
- Compare available plans (Starter, Professional, Enterprise)
- Usage metrics (branches, users)
- Upgrade via Stripe checkout (when configured)

**Subscription Plans:**
| Plan | Monthly Price | Branches | Users |
|:---|:---|:---|:---|
| Starter | Rs 2,999 | 1 | 5 |
| Professional | Rs 7,999 | 3 | 15 |
| Enterprise | Rs 19,999 | Unlimited | Unlimited |

**Who uses it:** Super Admin only

---

## PART 3: STAFF ROLE ACCESS SUMMARY

This table shows which tabs each role can access:

| Tab | Super Admin | Admin | Doctor | Sales | Marketing | Technician | Finance | Support |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Dashboard | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Leads | Yes | Yes | View Only | Yes | Yes | - | View Only | Yes |
| Appointments | Yes | Yes | - | Yes | - | Yes | - | - |
| Doctor Reviews | Yes | Yes | Yes | - | - | - | - | - |
| Parcels | Yes | Yes | - | - | - | Yes | - | - |
| Notifications | Yes | Yes | - | - | - | - | - | Yes |
| Follow-ups | Yes | Yes | Yes | - | - | - | - | Yes |
| Analytics | Yes | Yes | Yes | Yes | Yes | - | Yes | - |
| Testimonials | Yes | Yes | - | - | Yes | - | - | - |
| Articles | Yes | Yes | - | Yes | Yes | - | - | - |
| Treatment Plans | Yes | Yes | - | - | - | - | - | - |
| Users | Yes | - | - | - | - | - | - | - |
| Branches | Yes | - | - | - | - | - | - | - |
| Audit Logs | Yes | Yes | - | - | - | - | - | - |
| Contacts | Yes | Yes | - | - | - | - | - | - |
| Billing | Yes | - | - | - | - | - | - | - |

---

## PART 4: STAFF LOGIN CREDENTIALS

| Username | Role | Password | What They Can Do |
|:---|:---|:---|:---|
| admin | Super Admin | Set via ADMIN_PASSWORD | Full access to everything |
| dr.ritesh | Doctor | Doctor@123 | View leads, manage reviews and follow-ups, see analytics |
| dr.priyanka | Doctor | Doctor@123 | Same as above |
| sales.ravi | Sales | Sales@123 | Manage leads, appointments, analytics, content |
| tech.sonu | Technician | Technician@123 | Manage appointments and parcels |
| support.anjali | Support | Support@123 | Manage leads, notifications, follow-ups |
| marketing.neha | Marketing | Marketing@123 | Manage leads, appointments, analytics, content |

---

## PART 5: ENGAGEMENT & CONVERSION FEATURES

These features work automatically across the website to increase patient sign-ups:

| Feature | What It Does |
|:---|:---|
| **Floating WhatsApp Button** | Green WhatsApp button on every page for instant contact |
| **Engagement Sidebar** | Interactive sidebar with quiz, AI chat assistant, and booking shortcut |
| **Exit Intent Popup** | Appears when a user is about to leave the site, offering a free assessment |
| **Social Proof Bar** | Shows trust indicators and recent activity |
| **Dark Mode Toggle** | Moon icon in navbar lets users switch to dark theme |
| **Mobile Optimized** | 44px touch targets, swipe gestures on carousel, responsive design |

---

## PART 6: COMPLETE PAGE LIST (Quick Reference)

| # | Page Name | URL | Type |
|:---|:---|:---|:---|
| 1 | Homepage | `/` | Public |
| 2 | How It Works | `/how-it-works` | Public |
| 3 | At-Home Service | `/at-home` | Public |
| 4 | Assessment Form | `/assessment` | Public (Lead Gen) |
| 5 | Results Gallery | `/results` | Public |
| 6 | Science of Hair Health | `/science` | Public |
| 7 | Knowledge Hub | `/knowledge` | Public |
| 8 | Article Detail | `/knowledge/:slug` | Public |
| 9 | About Us | `/about` | Public |
| 10 | Our Doctors | `/doctors` | Public |
| 11 | Dr. Ritesh Profile | `/dr-ritesh` | Public |
| 12 | Treatment Plans & Pricing | `/pricing` | Public |
| 13 | Shop | `/shop` | Public |
| 14 | Male Hair Loss | `/hair-loss/male` | Public |
| 15 | Female Hair Loss | `/hair-loss/female` | Public |
| 16 | Children's Hair Loss | `/hair-loss/kids` | Public |
| 17 | Hair & Scalp Diseases | `/hair-diseases` | Public |
| 18 | Hair Transplant | `/hair-transplant` | Public |
| 19 | Patient Dashboard | `/dashboard` | Patient (OTP Login) |
| 20 | Admin Dashboard | `/admin` | Staff (Password Login) |
| 21 | Privacy Policy | `/privacy` | Legal |
| 22 | Terms of Service | `/terms` | Legal |
| - | 404 Not Found | Any invalid URL | System |

**Total: 22 pages + 16 admin tabs + patient dashboard portal**

---

*This document is for internal team reference. For the full technical architecture, see `docs/APPLICATION_REVIEW.md`.*

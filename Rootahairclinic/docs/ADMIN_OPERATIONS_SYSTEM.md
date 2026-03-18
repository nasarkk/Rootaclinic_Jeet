# Admin Operations System

## Overview

The admin dashboard is a comprehensive management interface for clinic operations, accessible at `/admin`. It provides tools for lead management, appointment scheduling, clinical reviews, analytics, and team administration.

## Admin Dashboard

The admin page is a standalone React component with no shared navbar/footer. It includes:

### Dashboard Tabs
1. **Overview** - Quick stats, action counts, recent activity
2. **Leads** - Patient lead management with search, filter, bulk operations
3. **Appointments** - Appointment scheduling and management
4. **Reviews** - Doctor review management
5. **Parcels** - Delivery tracking
6. **Follow-Ups** - Follow-up scheduling and tracking
7. **Notifications** - Notification management
8. **Analytics** - Charts and reports
9. **Content** - Testimonials, articles, FAQs management
10. **Products** - Product catalog management
11. **Team** - User management and roles
12. **Settings** - Billing, branches, audit logs

## Lead Management

### Listing & Search
- Paginated lead listing (20 per page, max 100)
- Search by name, phone, email
- Filter by status (new, contacted, scheduled, completed, cancelled)
- Filter by branch
- Sort by creation date (newest first)

### Operations
- View full lead details
- Update lead status with notes
- Soft delete leads (preserves data)
- Bulk status updates (up to 100 at once)
- CSV export with date/status/branch filters

### Stats Dashboard
- Total leads count
- New leads today
- Average hair health score
- Breakdown by status

## Appointment Management

- Create appointments for existing leads
- Three types: home_visit, clinic_visit, video_call
- Assign technicians
- Schedule dates and times
- Update status progression
- Filter by lead, branch
- Auto-notifications on scheduling and completion

## Clinical Review System

- Create reviews linked to leads
- Assign doctors
- Record diagnosis, prescription, treatment plan
- Link to predefined treatment plans
- Update review status
- Restricted to clinical roles (super_admin, admin, doctor)

## Delivery Management

- Create parcels for leads
- Record courier and tracking details
- Update delivery status
- Filter by lead

## Notification System

- View all notifications
- Create manual notifications
- Filter by lead
- Template-based notification creation
- Auto-notifications triggered by system events

## Follow-Up Management

- Schedule follow-ups for leads
- Types: check_in, treatment_review, feedback, payment_reminder
- Update status
- Track overdue follow-ups
- Mark as completed with timestamp

## Content Management

### Testimonials
- Create, update, soft-delete testimonials
- Toggle featured status
- Include video URLs

### Articles
- Create, update, soft-delete articles
- Manage published/draft status
- Category and slug management
- Featured article flagging

### FAQs
- Create and manage FAQ entries
- Category-based organization
- Sort order control

### Products
- Product catalog management
- Category, pricing, stock status
- Featured product flagging

## Analytics Dashboard

### Available Reports
- **Daily Leads**: Line chart showing lead creation trends (default: last 30 days)
- **Score Distribution**: Bar chart of hair score severity ranges
- **Conversion Funnel**: Funnel chart showing lead progression rates
- **Source Breakdown**: Pie chart of lead acquisition sources
- **Date Range Filtering**: Custom start/end date selection
- **Branch Filtering**: Per-branch analytics

### Action Counts
- New leads requiring attention
- Overdue follow-ups past scheduled date
- Pending reviews (completed appointments without doctor review)

## Team Management

### User Operations (Super Admin only)
- View all team members with pagination
- Create new users with role assignment
- Update user roles
- Change passwords (self or super_admin)
- Branch assignment

### Available Roles
- super_admin, admin, doctor, sales, marketing, technician, finance, support

## Branch Management

### Operations (Super Admin only)
- View all branches
- Create new branches
- Update branch details (name, city, state, address, phone, email)
- Toggle branch active status

## Billing & Subscriptions

### Features
- View current subscription plan
- Browse available plans (Starter, Growth, Enterprise)
- Stripe checkout session creation for plan upgrades
- Webhook handling for subscription lifecycle events

## Audit Logging

### Tracked Actions
- All create, update, delete operations
- Login and logout events
- Bulk operations
- Export operations
- Password changes

### Audit Log Details
- User ID and username
- Action type and target table
- Record ID
- Old and new values (sensitive fields redacted)
- IP address
- Request ID for correlation
- Timestamp

### Filtering
- By action type
- By table name
- By username
- By date range
- Paginated results

## Sample Data Seeding

The system includes comprehensive demo data generation:
- 25 sample leads with realistic Indian names and hair conditions
- Multiple appointments per lead
- Doctor reviews with clinical diagnoses
- Parcel shipments
- Follow-ups
- Notifications
- 50 audit log entries
- Staff user accounts (doctor, sales, technician, support, marketing)

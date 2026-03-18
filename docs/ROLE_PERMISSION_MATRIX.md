# Role & Permission Matrix — Roota Hair Clinic CRM

## 1. Role Definitions

### Super Admin
- Full system access including user management, configuration, and data export
- Can impersonate other roles for testing
- Access to all branches
- Cannot be deleted, only transferred

### Admin
- Full operational management
- Cannot manage Super Admin accounts
- Cannot modify system configuration
- Cannot delete audit logs

### Doctor
- Access to assigned patient medical records
- Can create diagnoses, prescriptions, treatment plans
- Can view own performance metrics
- Cannot access financial data or other doctors' patients

### Sales Agent
- Manages assigned leads through pipeline
- Can create appointments, log activities
- Can view own performance metrics
- Cannot access medical records or financial data

### Sales Manager
- Oversight of all sales agents in their team
- Can reassign leads, approve discounts
- Can view team performance reports
- Cannot access medical records

### Technician
- View assigned visits only
- Can upload images, complete checklists
- Can log complications
- Cannot view medical history or financial data

### Marketing Manager
- Full access to campaign management
- Read access to lead source data
- Can view marketing analytics
- Cannot access patient medical or financial data

### Finance Team
- Full access to invoices, payments, payouts
- Can process refunds (with approval)
- Can view revenue reports
- Cannot access medical records

### Customer Support
- Can view patient contact info and treatment status
- Can create/manage support tickets
- Cannot view detailed medical records
- Cannot modify financial records

### Patient (Self-Service)
- View own profile, treatment plan, invoices
- View own progress photos and reports
- Can submit support tickets
- Cannot view other patients or internal data

## 2. Granular Permission Matrix

### Lead Management

| Permission | Super Admin | Admin | Doctor | Sales Agent | Sales Mgr | Technician | Marketing | Finance | Support | Patient |
|-----------|:-----------:|:-----:|:------:|:-----------:|:---------:|:----------:|:---------:|:-------:|:-------:|:-------:|
| View all leads | W | W | - | - | R | - | R | - | R | - |
| View assigned leads | W | W | R | R | R | - | - | - | R | - |
| Create lead | W | W | - | W | W | - | - | - | W | - |
| Edit lead | W | W | - | Own | Team | - | - | - | - | - |
| Delete lead | W | - | - | - | - | - | - | - | - | - |
| Change lead status | W | W | - | Own | Team | - | - | - | - | - |
| Assign lead | W | W | - | - | W | - | - | - | - | - |
| Export leads | W | W | - | - | W | - | W | - | - | - |

### Patient Management

| Permission | Super Admin | Admin | Doctor | Sales Agent | Sales Mgr | Technician | Marketing | Finance | Support | Patient |
|-----------|:-----------:|:-----:|:------:|:-----------:|:---------:|:----------:|:---------:|:-------:|:-------:|:-------:|
| View patient list | W | W | Assigned | Own | Team | - | - | - | R | - |
| View patient profile | W | W | Assigned | Own | Team | Assigned | - | R | R | Own |
| Edit patient profile | W | W | Assigned | - | - | - | - | - | - | Own* |
| View medical records | W | R | Assigned | - | - | - | - | - | - | Own |
| Edit medical records | - | - | Assigned | - | - | - | - | - | - | - |
| View patient images | W | W | Assigned | - | - | Assigned | - | - | - | Own |
| Upload patient images | - | - | Assigned | - | - | Assigned | - | - | - | Own |
| Delete patient | W | - | - | - | - | - | - | - | - | - |

*Own = limited fields (contact info, address)

### Appointments

| Permission | Super Admin | Admin | Doctor | Sales Agent | Sales Mgr | Technician | Marketing | Finance | Support | Patient |
|-----------|:-----------:|:-----:|:------:|:-----------:|:---------:|:----------:|:---------:|:-------:|:-------:|:-------:|
| View all appointments | W | W | - | - | R | - | - | - | R | - |
| View assigned appointments | W | W | Assigned | Own | Team | Assigned | - | - | - | Own |
| Create appointment | W | W | - | W | W | - | - | - | W | - |
| Edit appointment | W | W | - | Own | Team | - | - | - | - | - |
| Cancel appointment | W | W | - | Own | Team | - | - | - | - | Own* |
| Complete appointment | W | W | - | - | - | Assigned | - | - | - | - |

*Own = can request cancellation, requires confirmation

### Doctor Reviews

| Permission | Super Admin | Admin | Doctor | Sales Agent | Sales Mgr | Technician | Marketing | Finance | Support | Patient |
|-----------|:-----------:|:-----:|:------:|:-----------:|:---------:|:----------:|:---------:|:-------:|:-------:|:-------:|
| View reviews | W | W | Assigned | - | - | - | - | - | - | Own |
| Create review | - | - | W | - | - | - | - | - | - | - |
| Edit review | - | - | Own | - | - | - | - | - | - | - |
| Assign to doctor | W | W | - | - | - | - | - | - | - | - |

### Financial

| Permission | Super Admin | Admin | Doctor | Sales Agent | Sales Mgr | Technician | Marketing | Finance | Support | Patient |
|-----------|:-----------:|:-----:|:------:|:-----------:|:---------:|:----------:|:---------:|:-------:|:-------:|:-------:|
| View invoices | W | W | - | - | R | - | - | W | - | Own |
| Create invoice | W | W | - | - | - | - | - | W | - | - |
| Process payment | W | - | - | - | - | - | - | W | - | Own |
| Request refund | W | W | - | - | - | - | - | W | - | Own |
| Approve refund | W | W | - | - | - | - | - | - | - | - |
| View revenue reports | W | W | - | - | R | - | - | W | - | - |
| View doctor payouts | W | W | Own | - | - | - | - | W | - | - |
| Approve discounts | W | W | - | - | W* | - | - | - | - | - |

*W = up to 15% only

### Inventory

| Permission | Super Admin | Admin | Doctor | Sales Agent | Sales Mgr | Technician | Marketing | Finance | Support | Patient |
|-----------|:-----------:|:-----:|:------:|:-----------:|:---------:|:----------:|:---------:|:-------:|:-------:|:-------:|
| View inventory | W | W | - | - | - | R | - | R | - | - |
| Manage stock | W | W | - | - | - | - | - | - | - | - |
| Create dispatch | W | W | - | - | - | - | - | - | - | - |
| View dispatch log | W | W | - | - | - | R | - | R | R | Own |

### Marketing & Campaigns

| Permission | Super Admin | Admin | Doctor | Sales Agent | Sales Mgr | Technician | Marketing | Finance | Support | Patient |
|-----------|:-----------:|:-----:|:------:|:-----------:|:---------:|:----------:|:---------:|:-------:|:-------:|:-------:|
| View campaigns | W | R | - | - | R | - | W | - | - | - |
| Create/edit campaigns | W | - | - | - | - | - | W | - | - | - |
| View marketing analytics | W | R | - | - | R | - | W | - | - | - |
| Manage UTM sources | W | - | - | - | - | - | W | - | - | - |

### System & Audit

| Permission | Super Admin | Admin | Doctor | Sales Agent | Sales Mgr | Technician | Marketing | Finance | Support | Patient |
|-----------|:-----------:|:-----:|:------:|:-----------:|:---------:|:----------:|:---------:|:-------:|:-------:|:-------:|
| View audit logs | W | R | - | - | - | - | - | - | - | - |
| Manage users | W | - | - | - | - | - | - | - | - | - |
| Manage roles | W | - | - | - | - | - | - | - | - | - |
| System configuration | W | - | - | - | - | - | - | - | - | - |
| Data export (full) | W | W | - | - | - | - | - | - | - | - |
| View own activity | W | W | W | W | W | W | W | W | W | W |

## 3. Data Scope Rules

| Role | Scope Type | Rule |
|------|-----------|------|
| Super Admin | Global | All data across all branches |
| Admin | Global or Branch | Configurable per admin |
| Doctor | Assigned | Only patients explicitly assigned to them |
| Sales Agent | Own | Only leads/patients they are assigned to |
| Sales Manager | Team | All leads/patients of their team members |
| Technician | Assigned | Only visits assigned to them, on visit day only |
| Marketing Manager | Marketing | All lead source data, no patient medical/financial |
| Finance Team | Financial | All financial records, limited patient profile |
| Customer Support | All Patients (Limited) | Contact info + treatment status only |
| Patient | Own | Only their own data |

## 4. Authentication Requirements

| Role | Auth Method | 2FA Required | Session Timeout |
|------|-----------|:------------:|:--------------:|
| Super Admin | Email + password | Yes | 2 hours |
| Admin | Email + password | Yes | 4 hours |
| Doctor | Email + password | Yes | 8 hours |
| Sales Agent | Email + password | No | 8 hours |
| Sales Manager | Email + password | Yes | 8 hours |
| Technician | Phone OTP | No | Visit duration |
| Marketing Manager | Email + password | No | 8 hours |
| Finance Team | Email + password | Yes | 4 hours |
| Customer Support | Email + password | No | 8 hours |
| Patient | Phone OTP | No | 30 days |

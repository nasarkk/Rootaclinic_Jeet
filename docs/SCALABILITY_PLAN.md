# Scalability Plan — Roota Hair Clinic CRM

## 1. Multi-Location Architecture

### Branch Model
```
Roota HQ (Mumbai)
├── Mumbai Branch (current)
├── Delhi NCR Branch
├── Bangalore Branch
├── Hyderabad Branch
├── Chennai Branch
├── Pune Branch
├── Kolkata Branch
└── Ahmedabad Branch
```

### Data Isolation Strategy
- **Single database, multi-tenant by branch_id**
- Every operational entity (leads, patients, appointments, parcels, inventory) carries a `branch_id` foreign key
- Role-based scope filtering: Branch Admin sees only their branch, Super Admin sees all
- Shared entities (treatment_plans, articles, FAQs, campaigns) are global
- Cross-branch patient transfer supported with audit trail

### Query Pattern
```sql
-- All operational queries include branch filter
SELECT * FROM leads WHERE branch_id = :user_branch_id AND deleted_at IS NULL;

-- Admin/Super Admin bypass
SELECT * FROM leads WHERE deleted_at IS NULL; -- branch_id filter removed
```

## 2. Capacity Planning

### Current Baseline (Single Branch)
| Resource | Current | Target (12 months) |
|----------|---------|-------------------|
| Patients | ~100 | 10,000+ |
| Leads/month | ~50 | 2,000+ |
| Appointments/month | ~30 | 1,500+ |
| Doctors | 1 | 10+ |
| Technicians | 2-3 | 50+ |
| Sales agents | 1-2 | 20+ |
| Database size | ~10MB | ~5GB |
| API requests/day | ~500 | ~50,000+ |

### Scaling Triggers
| Metric | Threshold | Action |
|--------|-----------|--------|
| API response time P95 | > 500ms | Add database read replicas |
| Database connections | > 80% pool | Increase pool size, add connection pooler (PgBouncer) |
| Database size | > 1GB | Implement table partitioning (by created_at) |
| Monthly leads | > 5,000 | Add Redis cache for dashboard queries |
| Concurrent users | > 100 | Add horizontal scaling (Replit autoscale) |
| Image storage | > 10GB | Move to CDN (Cloudflare R2 or S3) |

## 3. Database Scaling Strategy

### Phase 1: Optimization (0-6 months, up to 5,000 patients)
- Add indexes per DATABASE_ARCHITECTURE_BLUEPRINT.md
- Implement query result caching for dashboard/analytics (5-minute TTL)
- Optimize N+1 queries in storage layer
- Add connection pooling configuration

### Phase 2: Read Scaling (6-12 months, up to 20,000 patients)
- Add PostgreSQL read replica for analytics/reporting queries
- Route writes to primary, reads to replica
- Implement materialized views for dashboard KPIs
- Partition leads and audit_logs tables by month

### Phase 3: Full Scale (12+ months, 50,000+ patients)
- Consider dedicated analytics database (data warehouse)
- Implement event-driven architecture for real-time updates
- Add Redis for session management and rate limiting
- Consider microservice extraction for high-traffic modules (notifications, analytics)

## 4. Application Scaling

### Horizontal Scaling (Replit Autoscale)
- Current: Single instance, autoscale target configured
- Stateless server design: No in-memory state, all state in database
- Session management: Database-backed sessions (compatible with multiple instances)
- File uploads: Direct to cloud storage (not local filesystem)

### API Rate Limiting (Per Role)
| Role | Rate Limit | Window |
|------|-----------|--------|
| Patient | 60 req/min | Per user |
| Sales Agent | 120 req/min | Per user |
| Doctor | 120 req/min | Per user |
| Admin | 300 req/min | Per user |
| Public (unauthenticated) | 30 req/min | Per IP |
| API integration | 600 req/min | Per key |

## 5. Multi-Doctor Scaling

### Case Assignment Algorithm
```
1. Filter available doctors by specialization match
2. Filter by current caseload (below max_daily_cases)
3. Sort by:
   a. Lowest current pending reviews
   b. Highest relevant success rate
   c. Round-robin tiebreaker
4. Assign to top candidate
5. If no doctor available → Queue with priority flag
```

### Doctor Availability Management
- Weekly recurring availability slots
- Leave/holiday management
- Emergency override for urgent cases
- Automatic case redistribution on extended leave

## 6. Multi-Admin Scaling

### Admin Hierarchy
```
Super Admin (system-wide)
├── Regional Admin (multi-branch)
│   ├── Branch Admin (single branch)
│   │   ├── Operations Manager
│   │   ├── Sales Manager
│   │   └── Finance Manager
│   └── Branch Admin (single branch)
└── Regional Admin (multi-branch)
```

### Scope Inheritance
- Super Admin: all branches, all data
- Regional Admin: assigned branches, all data within scope
- Branch Admin: single branch, all operational data
- Managers: single branch, departmental data

## 7. Notification Scaling

### Current: In-App Only
### Target: Multi-Channel

| Channel | Provider | Volume Capacity |
|---------|----------|----------------|
| In-App | Built-in | Unlimited |
| Email | Resend/SendGrid | 10,000/month |
| SMS | Twilio/MSG91 | 5,000/month |
| WhatsApp | WhatsApp Business API | 5,000/month |
| Push | Firebase FCM | Unlimited |

### Queue Strategy
- Use database-backed job queue for notification dispatch
- Priority levels: urgent (immediate), normal (within 5 min), batch (hourly)
- Retry logic: 3 attempts with exponential backoff
- Dead letter handling: log failed notifications for manual review

## 8. Image & File Storage Scaling

### Current: Bundled in Application
### Target: CDN-Backed Storage

| Content Type | Storage | CDN | Cache |
|-------------|---------|-----|-------|
| Patient images | Cloud storage (S3/R2) | Yes | Private, signed URLs |
| Treatment photos | Cloud storage (S3/R2) | Yes | Private, signed URLs |
| Marketing images | Cloud storage (S3/R2) | Yes | Public, 30-day cache |
| Documents (consent, prescriptions) | Cloud storage (S3/R2) | No | Private, signed URLs |
| App static assets | Build output | Yes | Public, immutable hash |

## 9. Performance Targets

| Metric | Target | Current |
|--------|--------|---------|
| Homepage load (LCP) | < 2.5s | ~3s |
| API response P50 | < 100ms | ~5ms |
| API response P95 | < 500ms | ~20ms |
| Database query P95 | < 200ms | ~10ms |
| Time to interactive | < 3.5s | ~4s |
| Uptime | 99.9% | N/A |
| Error rate | < 0.1% | ~0% |

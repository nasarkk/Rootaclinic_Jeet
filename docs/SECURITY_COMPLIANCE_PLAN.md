# Security & Compliance Plan — Roota Hair Clinic CRM

## 1. Data Classification

| Classification | Examples | Storage | Access | Retention |
|---------------|---------|---------|--------|-----------|
| Critical | Passwords, payment tokens, API keys | Encrypted, hashed | System only | Never logged |
| Sensitive Medical | Diagnosis, prescriptions, scalp images | Encrypted at rest | Doctor + Admin | 7 years minimum |
| Personal (PII) | Name, phone, email, address | Encrypted at rest | Role-based | Duration of relationship + 3 years |
| Operational | Appointments, parcels, inventory | Standard | Role-based | 5 years |
| Public | Articles, FAQs, testimonials | Standard | All | Indefinite |

## 2. Data Encryption

### At Rest
- Database: PostgreSQL TDE (Transparent Data Encryption) for sensitive columns
- Specific encrypted fields: medical_history, diagnosis, prescription, patient phone/email in exports
- File storage: Server-side encryption for all uploaded images and documents
- Backups: Encrypted with separate key

### In Transit
- All traffic over HTTPS (TLS 1.2+) — enforced by Helmet HSTS header
- API authentication tokens: JWT with RS256 signing
- Internal service communication: Encrypted

### Key Management
- Environment variables for application secrets
- Database encryption keys rotated quarterly
- API keys have expiration dates and scope limits

## 3. Access Control

### Authentication
- Password requirements: Minimum 12 characters, mixed case, numbers, special characters
- Password hashing: bcrypt with cost factor 12
- Session management: Database-backed, configurable timeout per role
- Failed login lockout: 5 attempts → 15-minute lock, 10 attempts → 1-hour lock + admin alert
- Two-factor authentication: Required for Admin, Doctor, Finance roles

### Authorization
- Role-Based Access Control (RBAC) as defined in ROLE_PERMISSION_MATRIX.md
- Row-level security: Branch isolation, assignment-based access
- API endpoints: Middleware validates role + scope before processing
- Frontend: Route guards + component-level permission checks

## 4. Audit Trail

### What Gets Logged
| Event | Data Captured |
|-------|--------------|
| Login/logout | User ID, timestamp, IP, user agent, success/fail |
| Data create | User ID, entity type, entity ID, new values |
| Data update | User ID, entity type, entity ID, old values, new values |
| Data delete | User ID, entity type, entity ID, old values |
| Data view (sensitive) | User ID, entity type, entity ID, purpose |
| Data export | User ID, entity types, row count, format |
| Permission change | User ID, target user, old role, new role, granted by |
| Configuration change | User ID, setting, old value, new value |

### Audit Log Properties
- Append-only: No updates or deletes allowed on audit_logs table
- Tamper-resistant: Hash chain linking consecutive entries
- Retention: Minimum 3 years, archived to cold storage after 1 year
- Access: Super Admin only, with logged access

## 5. Medical Data Compliance

### Consent Management
- Digital consent forms with version tracking
- Content hash verification (SHA-256) to detect tampering
- Timestamp and IP address recorded at signing
- Separate consents for: treatment, data processing, photo usage, communication
- Consent withdrawal supported with immediate effect on data processing
- Minor patients require guardian consent

### Medical Record Integrity
- Doctor entries are append-only (corrections create new entries, not overwrites)
- Prescription records are immutable once signed
- Before/after images timestamped with GPS metadata stripped
- All medical decisions linked to responsible doctor via audit trail

### Patient Rights
| Right | Implementation |
|-------|---------------|
| Access own data | Patient portal with full data visibility |
| Data portability | Export API in standard format (JSON/PDF) |
| Rectification | Patient can request corrections, verified by staff |
| Erasure | Soft delete with anonymization (medical records retained per law) |
| Restrict processing | Consent withdrawal flags, processing paused |
| Complaint | Support ticket category for data concerns |

## 6. Network & Infrastructure Security

### Current (Replit Deployment)
- HTTPS enforced by platform
- Firewall: Only port 5000 exposed (mapped to 80/443)
- DDoS protection: Platform-level
- Rate limiting: 100 req/15min on API routes (implemented)

### Security Headers (Implemented)
```
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 0
X-DNS-Prefetch-Control: off
X-Download-Options: noopen
X-Permitted-Cross-Domain-Policies: none
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
```

### API Security
- Input validation: Zod schemas on all endpoints
- Request size limits: 1MB JSON/URL-encoded bodies
- SQL injection prevention: Drizzle ORM parameterized queries
- XSS prevention: React's built-in escaping + CSP headers
- CSRF: SameSite cookies + origin verification
- File upload validation: Type checking, size limits, virus scanning (future)

## 7. Backup & Disaster Recovery

### Backup Strategy
| Type | Frequency | Retention | Location |
|------|-----------|-----------|----------|
| Full database backup | Daily (2am) | 30 days | Secondary region |
| Incremental backup | Every 6 hours | 7 days | Secondary region |
| Transaction log backup | Continuous (WAL) | 72 hours | Local + remote |
| Application code | Git (every commit) | Indefinite | Git provider |
| Configuration | Git (every commit) | Indefinite | Git provider |
| Uploaded files | Daily sync | 30 days | Secondary storage |

### Recovery Targets
- Recovery Point Objective (RPO): < 6 hours (max data loss)
- Recovery Time Objective (RTO): < 2 hours (max downtime)

### Disaster Recovery Procedure
1. Detect failure (monitoring alerts)
2. Assess scope (database, application, infrastructure)
3. Notify stakeholders
4. Deploy from latest backup to standby environment
5. Verify data integrity
6. Switch DNS/traffic
7. Post-incident review

## 8. Incident Response

### Severity Levels
| Level | Description | Response Time | Escalation |
|-------|------------|---------------|-----------|
| P0 - Critical | Data breach, system down, patient safety | 15 minutes | CTO + Legal immediately |
| P1 - High | Major feature broken, data corruption risk | 1 hour | Engineering lead |
| P2 - Medium | Feature degraded, performance issue | 4 hours | On-call engineer |
| P3 - Low | Minor bug, cosmetic issue | 24 hours | Normal queue |

### Data Breach Response Protocol
1. **Contain**: Isolate affected systems, revoke compromised credentials
2. **Assess**: Determine scope of breach (what data, how many patients)
3. **Notify**: Legal team within 1 hour, affected patients within 72 hours
4. **Remediate**: Patch vulnerability, rotate all credentials
5. **Report**: Full incident report with root cause analysis
6. **Improve**: Update security controls to prevent recurrence

## 9. Compliance Checklist

### Medical Data Handling
- [ ] Patient data encrypted at rest
- [ ] Consent forms versioned and immutable
- [ ] Medical records retention: 7 years minimum
- [ ] Doctor actions linked to license number
- [ ] Prescription records auditable
- [ ] Patient data export available on request
- [ ] Data anonymization process for analytics

### Operational Security
- [ ] Role-based access control enforced
- [ ] Audit logging for all data access
- [ ] Failed login alerting active
- [ ] Session timeout configured per role
- [ ] API rate limiting active
- [ ] Security headers configured
- [ ] Input validation on all endpoints
- [ ] Backup tested monthly

### Privacy
- [ ] Privacy policy published and accessible
- [ ] Cookie/tracking consent mechanism
- [ ] Data processing purposes documented
- [ ] Third-party data sharing agreements
- [ ] Patient data deletion process documented
- [ ] Staff data handling training documented

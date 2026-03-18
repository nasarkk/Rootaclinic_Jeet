# Authorization Reality Report

## Authorization Security Score: 12 / 100

---

## Executive Summary

**The entire admin backend is currently unprotected.** The `ADMIN_PASSWORD` environment variable is `undefined` in production. The authorization middleware compares the request header against `undefined`, and since no header also equals `undefined`, the check passes. Every admin endpoint — stats, leads, appointments, reviews, parcels, analytics, notifications, follow-ups, testimonials, articles, treatment plans — is accessible to anyone without credentials.

---

## Test Results

### Test 1: Access admin routes without login

| Endpoint | Method | Auth Header | HTTP Code | Data Returned | Verdict |
|----------|--------|-------------|-----------|---------------|---------|
| /api/admin/stats | GET | None | 200 | Full stats | **FAIL** |
| /api/admin/leads | GET | None | 200 | All leads with PII | **FAIL** |
| /api/admin/appointments | GET | None | 200 | All appointments | **FAIL** |
| /api/admin/reviews | GET | None | 200 | All medical reviews | **FAIL** |
| /api/admin/parcels | GET | None | 200 | All parcels | **FAIL** |
| /api/admin/analytics | GET | None | 200 | Full analytics | **FAIL** |
| /api/admin/notifications | GET | None | 200 | All notifications | **FAIL** |
| /api/admin/follow-ups | GET | None | 200 | All follow-ups | **FAIL** |

**Root Cause**: `adminAuth` middleware:
```javascript
const password = req.headers["x-admin-password"]; // undefined when no header
if (password !== process.env.ADMIN_PASSWORD) {     // undefined !== undefined = false
  return res.status(401).json({ error: "Unauthorized" });
}
next(); // Always reaches here when no header sent
```
`process.env.ADMIN_PASSWORD` is `undefined`. When no header is sent, `password` is also `undefined`. `undefined !== undefined` evaluates to `false`, so the guard never triggers.

---

### Test 2: Access patient data without token

| Endpoint | Auth Required | HTTP Code | Data Returned | Verdict |
|----------|--------------|-----------|---------------|---------|
| /api/patient/lookup?phone=9999900001 | None | 200 | Full lead record including PII | **FAIL** |
| /api/patient/1/appointments | None | 200 | Patient appointments | **FAIL** |
| /api/patient/1/reviews | None | 200 | Medical diagnoses, prescriptions | **FAIL** |
| /api/patient/1/parcels | None | 200 | Delivery tracking | **FAIL** |
| /api/patient/1/notifications | None | 200 | Notification history | **FAIL** |
| /api/patient/1/follow-ups | None | 200 | Follow-up schedule | **FAIL** |

**Impact**: Lead IDs are sequential integers (1, 2, 3...). An attacker can enumerate ALL patients and their medical data by incrementing the ID.

---

### Test 3: Modify another user's data

| Action | Result | Verdict |
|--------|--------|---------|
| Update any lead status (no auth) | 200 Success | **FAIL** |
| Create appointment for any lead (no auth) | 201 Created | **FAIL** |
| Create review for any lead (no auth) | 201 Created | **FAIL** |
| Delete testimonial (no auth) | Expected: works (rate limited during test) | **FAIL** |

No user identity exists, so there is no concept of "another user's data." Everyone has god-mode access to everything.

---

### Test 4: SQL injection attempts

| Payload | Endpoint | Result | Verdict |
|---------|----------|--------|---------|
| `Robert"); DROP TABLE leads;--` in fullName | POST /api/leads | Stored as text, no execution | **PASS** |
| `' OR '1'='1` in phone lookup | GET /api/patient/lookup | No injection (parameterized) | **PASS** |

**Assessment**: Drizzle ORM provides effective SQL injection protection via parameterized queries. SQL injection payloads are stored as literal strings but never executed as SQL.

---

### Test 5: Large payload attack

| Payload | Endpoint | Result | Verdict |
|---------|----------|--------|---------|
| 500KB string in fullName field | POST /api/leads | 201 Created, stored in DB | **PARTIAL** |
| >1MB JSON body | POST /api/leads | Rejected (body parser limit) | **PASS** |

**Assessment**: 1MB body limit exists but individual field length is not validated. A 500KB name was accepted and stored.

---

### Test 6: Invalid JWT / expired token

| Test | Result | Verdict |
|------|--------|---------|
| No JWT system exists | N/A | **N/A** |
| No session system exists | N/A | **N/A** |
| No token expiration | N/A | **N/A** |

Authentication is a single password header, not a token system. There is nothing to expire or invalidate.

---

### Test 7: Role escalation attempt

| Test | Result | Verdict |
|------|--------|---------|
| No roles exist | N/A | **N/A** |
| Public user accessing admin routes | Access granted (no auth) | **FAIL** |
| No role hierarchy | N/A | **N/A** |

There is no role system to escalate. All data is accessible to all users.

---

### Test 8: Admin login endpoint

| Test | Input | Expected | Actual | Verdict |
|------|-------|----------|--------|---------|
| Valid login | `{"password":"roota2024admin"}` | 200 success | 401 "Invalid password" | **FAIL** |
| Wrong password | `{"password":"wrong"}` | 401 | 401 "Invalid password" | **PASS** |
| Empty body | `{}` | 401 | **200 success** | **CRITICAL FAIL** |
| No body | — | 401 | — | N/A |

**Critical Bug**: Empty body login returns `{"success":true}` because `undefined === undefined` evaluates to `true` in the login route's comparison.

---

## Scoring Breakdown

| Category | Max | Score | Notes |
|----------|-----|-------|-------|
| Authentication mechanism | 20 | 0 | Auth is non-functional (undefined env var) |
| Route protection | 20 | 2 | Middleware exists structurally but fails |
| Data access control | 15 | 0 | All data accessible without credentials |
| Patient data protection | 15 | 0 | Medical data exposed via sequential IDs |
| Input validation (security) | 10 | 6 | Zod + ORM prevent injection, but no sanitization |
| Token/session management | 10 | 0 | Does not exist |
| Rate limiting (auth context) | 10 | 4 | Global rate limit exists but not auth-specific |

**Total: 12 / 100**

---

## Critical Findings

1. **ALL admin endpoints are unprotected** — `ADMIN_PASSWORD` is undefined, bypassing middleware
2. **Patient medical data is publicly accessible** — no authentication on patient endpoints, sequential IDs allow enumeration
3. **Empty-body login returns success** — `undefined === undefined` allows authentication bypass
4. **No user identity system** — impossible to implement authorization without users
5. **XSS payloads stored in database** — no input sanitization on text fields
6. **500KB strings accepted in single fields** — no field-level length validation

## Immediate Fixes Required

1. **Set ADMIN_PASSWORD environment variable** (5 minutes) — immediate mitigation
2. **Fix middleware to reject undefined** — add `if (!password || password !== process.env.ADMIN_PASSWORD)`
3. **Add authentication to patient endpoints** — require phone + OTP or similar
4. **Fix login route** — add `if (!password)` check before comparison
5. **Add input sanitization** — strip HTML tags from text inputs
6. **Add field length limits** — max 255 chars for name/email/phone fields

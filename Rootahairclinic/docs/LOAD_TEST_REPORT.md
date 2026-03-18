# Load Test Report

## Test Environment
- **Platform**: Replit (shared infrastructure)
- **Server**: Express.js, single process, Node.js 20
- **Database**: PostgreSQL (Replit-hosted)
- **Rate Limiter**: 100 requests / 15 minutes per IP
- **Test Method**: curl with concurrent batches + direct PostgreSQL queries

---

## 1. Bulk Insert Test

### Setup
Attempted 500 concurrent lead inserts via POST /api/leads (batches of 20 concurrent).

### Results

| Metric | Value |
|--------|-------|
| Attempted inserts | 500 |
| Successful inserts | ~15 (before rate limiting) |
| Rate-limited (429) | ~485 |
| Total wall time | 9,075ms |
| Avg per successful insert | ~18ms |

**Observation**: The rate limiter (100 req/15min) blocked the vast majority of bulk insert attempts. This is actually correct behavior for preventing abuse, but it also means:
- Bulk data import is impossible via API
- A legitimate high-traffic day (100+ form submissions in 15 minutes) would block real users
- No separate rate limit tiers for admin vs public vs internal operations

### Insert Performance (direct DB, bypassing API rate limit)
- Single insert via Drizzle ORM: ~2-5ms
- Concurrent inserts: Handled well by PostgreSQL connection pool

---

## 2. Read Performance

### At ~20 Records (Current Production Data)

| Endpoint | Response Time | Response Size | Records |
|----------|-------------|---------------|---------|
| GET /api/admin/leads | 1ms | 8.8 KB | 19 |
| GET /api/admin/stats | 2ms | ~200 bytes | Aggregated |
| GET /api/admin/analytics | 3ms | ~1 KB | Aggregated |
| GET /api/patient/lookup?phone=X | 1ms | ~500 bytes | 1 |
| GET /api/testimonials | 1ms | ~5 KB | 12 |
| GET /api/articles | 1ms | ~8 KB | 6 |
| GET /api/faqs | 1ms | ~4 KB | 8 |

**At current scale, all queries are fast.** Sequential scans on 20 rows complete in <5ms.

### Projected Performance at Scale (Estimated)

| Records | /api/admin/leads Response Size | Estimated Response Time | Usability |
|---------|-------------------------------|------------------------|-----------|
| 100 | ~44 KB | ~10ms | Good |
| 500 | ~220 KB | ~30ms | Acceptable |
| 1,000 | ~440 KB | ~60ms | Degrading |
| 5,000 | ~2.2 MB | ~200ms | Poor |
| 10,000 | ~4.4 MB | ~500ms | Unusable |
| 50,000 | ~22 MB | ~2-5s | Broken |

**Root cause**: No pagination means every list query returns the complete dataset. Response size grows linearly with records.

---

## 3. Concurrent Read Test

### 50 Simultaneous Full-List Requests

| Metric | Value |
|--------|-------|
| Concurrent requests | 50 |
| Total wall time | 786ms |
| Avg per request | ~15ms |
| Rate-limited requests | Most (only 100 allowed per 15min window) |

**Observation**: Rate limiter means concurrent load testing is unreliable. In a real scenario with 50 concurrent users all hitting the leads list:
- First ~100 requests in the window would succeed
- All subsequent requests return 429
- No graceful degradation — hard cutoff

---

## 4. Rate Limiting Behavior

| Test | Result |
|------|--------|
| 120 rapid requests to /api/faqs | 120/120 blocked (429) after previous test exhausted quota |
| Rate limit window | 15 minutes |
| Limit per window | 100 requests |
| Scope | Per IP, all /api/ routes share the same pool |
| Rate limit on non-API routes | None |

**Issues**:
- Single pool for all API routes — a user browsing the site (loading testimonials, FAQs, articles) burns through the same 100-request quota as admin operations
- No separate limits for read vs write operations
- No separate limits for admin vs public endpoints
- No separate limits for AI endpoints (expensive OpenAI calls share the same pool)
- Rate limit response: `{"error":"Too many requests, please try again later."}` — no retry-after header observed

---

## 5. Memory and CPU Considerations

### Observed Behavior
- Node.js single-process: ~80-120MB RSS (typical for Express + Drizzle)
- No cluster mode: single CPU core utilized
- No worker threads: all processing synchronous
- No memory leaks detected during short test window

### Risk Factors
- **Response body logging**: Every API response body is captured and logged via middleware. At scale, this consumes memory for string buffering and disk/console space for output.
- **No response compression**: Every response sent uncompressed. A 4.4MB leads response at 10K records is sent as-is.
- **AI endpoints**: OpenAI API calls (chat, image gen) are synchronous and block the event loop for 5-30 seconds per request. Under load, these could queue up and increase response times for all other routes.

---

## 6. Database Connection Pool

| Setting | Value |
|---------|-------|
| Pool implementation | pg Pool (node-postgres) |
| Max connections | 10 (default) |
| Idle timeout | 10s (default) |
| Connection timeout | Not configured |

**Assessment**: Default pool of 10 connections is adequate for current load but would bottleneck at 50+ concurrent database operations.

---

## 7. Blocking Behavior Analysis

| Scenario | Blocking? | Impact |
|----------|-----------|--------|
| Normal CRUD operations | No | Fast, non-blocking I/O |
| AI photo analysis (OpenAI) | YES | Blocks request for 5-30 seconds |
| AI chat (SSE streaming) | Partially | Long-lived connection, but streamed |
| Image generation (DALL-E) | YES | Blocks request for 10-60 seconds |
| Bulk list fetches | No | But large JSON serialization is CPU-bound |

**Most critical blocking**: OpenAI API calls. A single photo analysis request blocks a thread for up to 30 seconds. With 10 concurrent analysis requests, new requests would queue behind them.

---

## 8. Stress Test Summary

| Category | Score /10 | Notes |
|----------|-----------|-------|
| Insert throughput | 6 | Fast per-insert but rate limited |
| Read throughput (current) | 8 | Fast at current scale |
| Read scalability | 2 | No pagination = linear degradation |
| Concurrent handling | 4 | Single process, shared rate limit |
| Rate limiting design | 3 | Too aggressive, no tiers, shared pool |
| Connection pooling | 5 | Default config, adequate for now |
| Memory efficiency | 5 | Response body logging wastes memory |
| CPU efficiency | 4 | Single core, blocking AI calls |

### Overall Load Handling Score: 37 / 100

---

## Key Recommendations

| Priority | Fix | Effort | Impact |
|----------|-----|--------|--------|
| 1 | Add pagination to all list endpoints | 2-3 days | Prevents response size explosion |
| 2 | Separate rate limit tiers (public / admin / AI) | 4 hours | Prevents legitimate users from being blocked |
| 3 | Add database indexes on queried columns | 1 hour | Prevents query degradation at scale |
| 4 | Add response compression (gzip) | 30 min | Reduces bandwidth 60-80% |
| 5 | Move AI calls to background processing | 1 week | Prevents event loop blocking |
| 6 | Stop logging full response bodies | 30 min | Reduces memory and disk pressure |
| 7 | Configure connection pool size | 30 min | Increase max from 10 to 20-30 |
| 8 | Add cluster mode (PM2 or node cluster) | 2 hours | Utilize multiple CPU cores |

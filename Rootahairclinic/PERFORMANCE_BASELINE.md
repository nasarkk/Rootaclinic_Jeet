# PERFORMANCE BASELINE — Roota Hair Clinic
**Measured:** February 28, 2026 — Before any optimization

## Core Metrics

| Metric | Value | Target | Status |
|---|---|---|---|
| **JS Bundle (raw)** | 997 KB | < 500 KB | FAIL |
| **JS Bundle (gzipped)** | 274 KB | < 150 KB | FAIL |
| **CSS Bundle (raw)** | 128 KB | < 50 KB | MARGINAL |
| **CSS Bundle (gzipped)** | 19 KB | < 15 KB | MARGINAL |
| **Total Built Assets** | 19.36 MB | < 3 MB | CRITICAL FAIL |
| **Built Image Weight** | 18.28 MB | < 2 MB | CRITICAL FAIL |
| **Source Image Weight** | 42.75 MB | N/A | Reference only |
| **Code Splitting** | None (1 bundle) | Route-based | CRITICAL FAIL |
| **Lazy Loading Instances** | 9 across entire app | All below-fold images | FAIL |
| **Responsive Images (srcset)** | 0 | All images | CRITICAL FAIL |

## Estimated Core Web Vitals (4G Mobile)

| Metric | Estimated | Target | Status |
|---|---|---|---|
| **FCP** | ~3.5s | < 1.8s | FAIL |
| **LCP** | ~6-8s | < 2.5s | CRITICAL FAIL |
| **CLS** | ~0.15-0.25 | < 0.1 | FAIL |
| **TTI** | ~5-7s | < 3.8s | FAIL |

## Top 12 Largest Built Assets (Images)

| File | Size | Used On |
|---|---|---|
| 17-Years-of-Experience.png | 1.70 MB | Homepage hero slide 1 |
| hair-transplant.png | 1.60 MB | Hair Transplant page |
| medical-team.png | 1.42 MB | Doctors page |
| kids-hair-loss.png | 1.41 MB | Kids Hair Loss page |
| treatment-home-visit.png | 1.41 MB | Homepage hero slide 4, How It Works |
| treatment-consultation.png | 1.40 MB | Homepage hero slide 3, How It Works |
| treatment-lab-analysis.png | 1.33 MB | How It Works page |
| female-hair-loss.png | 1.28 MB | Female Hair Loss page |
| hair-diseases.png | 1.26 MB | Hair Diseases page |
| treatment-delivery.png | 0.96 MB | How It Works page |
| male-hair-loss.png | 0.61 MB | Male Hair Loss page |
| patient-results (17 JPGs) | 4.6 MB total | Results, Engagement Sidebar |

## Performance Bottlenecks

1. **No code splitting** — All 20+ pages in single 997KB JS bundle
2. **Uncompressed PNG images** — 12 PNG files averaging 1.3 MB each
3. **No responsive images** — Full-resolution served to all devices
4. **Hero carousel** — Loads 5 slides eagerly (teamPhoto=1.7MB, consultation=1.4MB, homeVisit=1.4MB)
5. **3 Google Font families** — Inter, Playfair Display, JetBrains Mono (all weights)
6. **JetBrains Mono unused** — Loaded but barely referenced
7. **Engagement Sidebar** — 1,071-line component with 9 image imports, loaded on every page
8. **Framer Motion** — Heavy animation library used extensively, contributes to bundle size
9. **No image preloading** — Hero LCP image has no preload hint
10. **Client-side rendering only** — No SSR for initial content paint

## Risk Areas

- Hero carousel images cause terrible LCP on mobile
- Single JS bundle means admin panel code ships to all visitors
- 59 unique image imports across the app, many duplicated across pages
- Google Fonts CSS is render-blocking
- No CDN configured for static assets

# Testing report

Tested on 10 December 2026 against production builds (`next build && next start`) in headless Chromium (Playwright). Two configurations were used:

- **Launch mode**: no environment variables. This is how the site goes live today.
- **Preview mode**: `SHOW_UNVERIFIED_CONTENT=true`, with Supabase pointed at a local mock of its REST API.

## Results

| Area | Test | Result |
|---|---|---|
| Build | `tsc --noEmit`, `eslint`, `next build` (27 routes prerendered) | Pass |
| Routes | All 17 brief routes respond; bare URLs 308 to the trailing slash; unknown URL returns the 404 page | Pass |
| Draft gating | Draft treatment pages return 404 in launch mode and render with banners + `noindex` in preview mode | Pass |
| Responsive | 13 pages × 7 widths (360, 390, 430, 768, 1366, 1440, 1920): no horizontal overflow, exactly one H1 per page, no console errors | Pass (after fixing a star row at 360px) |
| Mobile menu | Opens; Escape closes and returns focus; links navigate and close the menu | Pass (after fixing a panel that was invisible; see below) |
| Desktop dropdown | Keyboard: Enter opens, Escape closes; skip link is the first tab stop | Pass |
| Form: validation | Empty submit shows 5 field errors and focuses the first invalid field; `?treatment=` preselects | Pass |
| Form: submission (preview) | Browser → `/api/appointments/` → mock Supabase: row received with phone normalised to `+919876543210`, service-role auth header; success panel with reference shown | Pass |
| Form: launch mode | "Not live yet" notice shown; submit opens `wa.me/919015090371` with all details prefilled; no fake success shown | Pass |
| API | Invalid data → 422 with field errors; honeypot → 400; submitted in under 3 s → 400; cross-origin → 403; 6th request in 10 min from one IP → 429; Supabase not configured → 503 | Pass |
| Secrets | Service-role key not present in any client bundle (`.next/static`) | Pass |
| Database | `supabase/schema.sql` applied to PostgreSQL 16 with Supabase-style roles: idempotent re-run; CHECK constraints reject a bad phone / no consent; `anon` and `authenticated` get "permission denied" on SELECT and INSERT | Pass |
| SEO | Unique title/description per page, absolute canonical, robots meta (doctor/gallery placeholders `noindex`), valid JSON-LD (Dentist, WebSite, BreadcrumbList), sitemap lists only indexable pages | Pass |
| Accessibility | axe-core, WCAG 2.1 A/AA, 10 pages | 0 violations (after fixing two link-name mismatches) |
| Lighthouse (mobile, throttled) | `/`: Perf 97, A11y 100, BP 100, SEO 100 (LCP 2.5 s, CLS 0, TBT 110 ms). `/book-appointment/`: 95/100/100/100. `/treatments/`: 95/100/100/100 | Pass |

## Bugs found and fixed during testing

- The mobile menu panel was invisible because the header's `backdrop-filter` trapped the fixed-position panel. The blur is now removed while the menu is open.
- At 390px the header CTA overrode `hidden`, pushing the menu button off-screen.
- The success message wasn't scrolled into view after submitting.
- "Today" was computed during prerender (stale date limits); it's now computed at validation time.
- Logo and WhatsApp accessible names didn't match their visible text.
- `/treatments/` skipped a heading level.

## Not tested (and why)

- **A real Supabase project and Resend email**: no credentials were available. The handler was tested against a local mock of Supabase's REST API and the SQL against real PostgreSQL, but the email send path has not run. Test once with real keys (see DEPLOYMENT.md §5).
- **Google Maps embed, WhatsApp and Google review links**: these hosts are blocked from the build environment. The URLs are generated correctly (verified in the HTML and the intercepted WhatsApp URL), but the map tiles were not seen rendering.
- **Real phones and Safari/Firefox**: only Chromium was used. `tel:` links are standard but were not tapped on a device.

## Update: 16 treatments and photography (10 December 2026)

Re-tested on the launch-mode production build after adding 7 treatments, category grouping, a mega-menu and stock photography:

- Responsive sweep: 26 pages (including all 16 treatment pages) × 7 widths. No overflow, one H1 each, no console errors.
- axe WCAG 2.1 A/AA: 0 violations.
- Form: `?treatment=veneers` preselects, 19 options, and the WhatsApp fallback carries the new treatment names.
- Sitemap: 23 URLs (7 core pages + 16 treatments).
- Lighthouse (mobile): `/` 91/100/100/100 (LCP 3.0 s, now the hero photo), `/treatments/` 96/100/100/100, `/treatments/dental-implants/` 93/100/100/100. CLS 0 throughout.

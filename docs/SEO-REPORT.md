# SEO implementation report

## Page-level

Every page has a unique `<title>`, meta description, a single H1, a canonical URL (absolute, trailing slash), Open Graph and Twitter card tags, and a generated 1200×630 share image. Titles use the template `Page | Cavity Avengers Dental Clinic`.

| URL | Title focus | Indexed |
|---|---|---|
| `/` | Dentist in Mohan Garden, Uttam Nagar | Yes |
| `/about/` | Dental clinic in Mohan Garden | Yes |
| `/treatments/` | Dental treatments in Uttam Nagar | Yes |
| `/treatments/<slug>/` | e.g. "Root Canal Treatment in Uttam Nagar" | **Only when `published`.** Drafts return 404 in production |
| `/our-doctor/` | Dentist profile | `noindex` until the doctor is confirmed |
| `/gallery/` | Clinic gallery | `noindex` until photos exist |
| `/patient-reviews/` | Patient reviews | Yes |
| `/contact/` | Dentist near Pipal Chowk, Uttam Nagar | Yes |
| `/book-appointment/` | Book a dental appointment in Uttam Nagar | Yes |
| `/privacy-policy/` | Privacy policy | Yes |
| 404 | n/a | `noindex` |

The local keywords (Mohan Garden, Uttam Nagar, Pipal Chowk, West Delhi) appear naturally in titles, headings, body copy and the address. Treatment keywords are attached only to treatment pages, so they go live only when a treatment is confirmed.

## Technical

- `sitemap.xml`: lists only indexable, published pages (drafts, a doctor page without a doctor, and an empty gallery are excluded automatically).
- `robots.txt`: allows everything except `/api/` and points to the sitemap. Preview builds with drafts disallow everything.
- Trailing-slash URLs with a 308 redirect from the bare version, so there's one canonical form.
- Breadcrumb navigation, with `BreadcrumbList` JSON-LD on inner pages.
- Semantic HTML: header/nav/main/footer, `address`, ordered lists for real sequences, labelled sections.
- Static prerendering of every page, self-hosted fonts, SVG artwork (no heavy images), lazy-loaded map iframe.
- `lang="en-IN"`, `og:locale=en_IN`.
- Search Console verification through `GOOGLE_SITE_VERIFICATION`.

## Structured data (JSON-LD)

| Type | Where | Fields |
|---|---|---|
| `Dentist` (a `MedicalBusiness`/`LocalBusiness` subtype) | Every page | name, url, telephone, PostalAddress, image, logo, hasMap, areaServed. `email`, `sameAs` and `openingHoursSpecification` are added automatically **only** once filled in config |
| `WebSite` | Every page | name, url, publisher |
| `BreadcrumbList` | Inner pages | Crumb trail |
| `Service` + `FAQPage` | Published treatment pages only | name, description, provider, areaServed; FAQ Q&A matching visible text |

Deliberately **omitted**: `aggregateRating`/`review` (unverified, and Google ignores self-serving review markup for local businesses), `geo` (not cross-checked with Google), opening hours, prices, qualifications, awards.

## Local SEO

NAP (name, address, phone) is identical in the header/footer, location sections, contact page, schema and config (`src/config/business.ts` is the single source). Recommended next steps for the owner:

1. Link the website from the Google Business Profile.
2. Make sure the Google profile, Justdial, Mappls and other directories all use the same address format and phone number. One directory currently lists "Block L".
3. Submit the sitemap in Search Console.
4. Add real photos and confirmed treatments. Thin pages are kept `noindex` until then.

No ranking outcome is promised. Rankings depend on Google and on competition.

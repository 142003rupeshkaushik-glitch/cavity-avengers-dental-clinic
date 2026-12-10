# Cavity Avengers Dental Clinic: website

Official website for Cavity Avengers Dental Clinic, Pipal Chowk, Mohan Garden, Uttam Nagar, Delhi 110059.

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lucide · Supabase · Resend.

## Quick start

```bash
npm install
cp .env.example .env.local   # all values optional for local development
npm run dev                   # http://localhost:3000
```

```bash
npm run build && npm start    # production build
npm run lint
```

To see unconfirmed draft content locally (treatments, doctor and gallery placeholders), set `SHOW_UNVERIFIED_CONTENT=true` in `.env.local`.

## How the content works

The site **never publishes unverified business facts**. Everything about the clinic lives in config, and the UI hides whatever is not confirmed:

| File | Controls |
|---|---|
| `src/config/business.ts` | Name, address, phone, WhatsApp text, map links; email/hours/rating/doctor/social (hidden while `null`/empty) |
| `src/config/treatments.ts` | Treatment pages. `status: "draft"` → 404 in production; `"published"` → live page, nav, sitemap, schema |
| `src/config/gallery.ts` | Clinic photographs (gallery hidden while empty) |
| `src/config/navigation.ts` | Menus |
| `src/styles/theme.css` | **The whole colour system, fonts and radii.** Change a colour here and it updates everywhere |

To add a new treatment, add an object to `treatments` in `src/config/treatments.ts`. It gets a page at `/treatments/<slug>/` from the shared template, and you can pick or add an illustration variant in `src/components/illustrations/TreatmentArt.tsx`.

## Appointment enquiries

`/book-appointment/` → `POST /api/appointments/` (server-side Zod validation, honeypot, minimum fill time, same-origin check, rate limit) → Supabase `appointments` table (RLS on, no public access) → optional Resend email to the clinic.

- Without Supabase credentials the form says so plainly and sends the enquiry through WhatsApp instead. It never shows a fake confirmation.
- Every confirmation makes clear this is an **enquiry**; the clinic confirms the appointment by phone.

## Project structure

```
src/
  app/                 routes (one folder per URL), sitemap.ts, robots.ts, opengraph-image.tsx, api/
  components/
    brand/             logo mark, animated hero crest
    illustrations/     treatment + neighbourhood SVG art
    layout/            header, footer, WhatsApp button, motion provider
    sections/          page sections (hero, location, reviews, CTA, gallery…)
    treatments/        treatment card + grid
    forms/             appointment form
    ui/                button, accordion, breadcrumbs, JSON-LD, reveal, draft banner
  config/              business facts, treatments, gallery, navigation, site/env, brand
  lib/                 seo/, validation/, supabase/, notify/, rate-limit
  styles/theme.css     design tokens
supabase/schema.sql    database schema + RLS
docs/                  research, assets, deployment, SEO, testing, pending checklist
```

## Documentation

- [Business research and verification checklist](docs/BUSINESS-RESEARCH.md)
- [Deployment guide](docs/DEPLOYMENT.md)
- [SEO implementation report](docs/SEO-REPORT.md)
- [Asset source manifest](docs/ASSET-MANIFEST.md)
- [Testing report](docs/TESTING-REPORT.md)
- [Pending integration checklist](docs/PENDING-CHECKLIST.md)

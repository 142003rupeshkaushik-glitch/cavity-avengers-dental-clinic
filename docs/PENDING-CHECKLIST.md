# Pending integration checklist

Each item says where the change goes. Most are a single edit in `src/config/`.

## Business information (from the clinic)

- [ ] **Confirm the 16 published treatments with the clinic.** For any it does not offer, set `status: "draft"` in `src/config/treatments.ts`; the page, menu entries, form option, sitemap entry and Service schema disappear automatically.
- [ ] Replace the representative stock photos with the clinic's own photographs where possible (`image` per treatment, `HeroVisual.tsx`, homepage About section).
- [x] Doctor details and photo → `business.doctor` in `src/config/business.ts` (Dr. Ajit Singh, from his profile card).
- [ ] Dr. Ajit Singh: Dental Council registration number and years of experience (fields `registration`, `experience`; shown automatically once filled), and the original high-resolution portrait.
- [ ] Confirm permission for the treatment photo (appears to be from Google Maps) and the licence for the hero photo (appears to be stock). See `docs/ASSET-MANIFEST.md`.
- [ ] Opening hours → `business.openingHours` (this also adds `openingHoursSpecification` to the schema).
- [ ] Google Business Profile link → `business.googleMapsUrl` (powers the map, the "Open in Google Maps" link and the review links).
- [ ] Current Google rating → `business.googleRating` with `checkedOn` date. Keep it up to date or set it back to `null`.
- [ ] Public email (optional) → `business.email`.
- [ ] Official social profiles → `business.social`.
- [ ] Clinic photographs with permission → `src/config/gallery.ts` and `docs/ASSET-MANIFEST.md`.
- [ ] Owner approval of all page copy, including the general treatment information.

## Integrations

- [ ] Supabase project + run `supabase/schema.sql` → `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`.
- [ ] Resend + verified sending domain → `RESEND_API_KEY`, `EMAIL_FROM`, `CLINIC_NOTIFICATION_EMAIL` (the clinic's confirmed address).
- [ ] Domain → `NEXT_PUBLIC_SITE_URL`, then redeploy.
- [ ] Search Console → `GOOGLE_SITE_VERIFICATION`, then submit the sitemap.
- [ ] Add the website to the Google Business Profile.
- [ ] Send one live test enquiry and confirm the row and the email arrive.

## Optional improvements

- [ ] Stronger spam protection if abuse appears: Cloudflare Turnstile or Vercel Firewall rate limits. The built-in limiter is per server instance.
- [ ] A Hindi version of key pages.
- [ ] Dashboard access in Supabase for clinic staff (Organization → Members).
- [ ] Analytics with a consent-respecting tool (e.g. Vercel Analytics). Update the privacy policy if added.

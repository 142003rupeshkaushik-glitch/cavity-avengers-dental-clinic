# Asset manifest

Every visual on the site is listed here with its source and licence. **No photographs are used yet.**

No photographs of this clinic could be verified as clinic-owned. Google Maps photos can't be reused without permission, and a stock photo would be easy to mistake for the real clinic. So the site uses original vector illustrations made for this project, and each photo slot falls back to one until the clinic supplies real photographs.

## Current assets

| File | Source | Licence / permission | Used in | Alt text |
|---|---|---|---|---|
| `src/components/brand/paths.ts`, `Logo.tsx` | Original shield-and-tooth mark, created for this project | Owned by the client on handover | Header, footer, 404, CTA watermark | Decorative (`aria-hidden`); the logo link is labelled "Cavity Avengers Dental Clinic, home" |
| `src/app/icon.svg` | Same mark | Same | Favicon, manifest, `logo` in schema | n/a |
| `src/components/brand/HeroCrest.tsx` | Original animated illustration | Same | Homepage hero | Decorative (`aria-hidden`) |
| `src/components/illustrations/TreatmentArt.tsx` (9 variants) | Original illustrations | Same | Treatment cards and pages | Decorative; card text names the treatment |
| `src/components/illustrations/NeighbourhoodArt.tsx` | Original abstract neighbourhood graphic (not a map, not to scale) | Same | Home "About" section, About page, empty gallery | Decorative |
| `src/app/opengraph-image.tsx` | Generated at build from brand tokens | Same | Social sharing preview | "Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar, Delhi" |
| Fonts: Outfit, DM Sans | Google Fonts, self-hosted by `next/font` | SIL Open Font License 1.1 | All text | n/a |
| Icons: Lucide | lucide-react | ISC licence | UI icons | Decorative; buttons have text labels |
| Google Maps embed | Google | Google Maps embed terms | Location sections | iframe title "Map showing Cavity Avengers Dental Clinic…" |

## Photo slots awaiting clinic photographs

| Slot | Config | Suggested shot | Suggested alt text |
|---|---|---|---|
| Gallery | `clinicPhotos` in `src/config/gallery.ts` | Exterior with signage | "Entrance of Cavity Avengers Dental Clinic at Pipal Chowk, Mohan Garden" |
| Gallery | same | Reception | "Reception desk at Cavity Avengers Dental Clinic" |
| Gallery | same | Waiting area | "Patient waiting area at Cavity Avengers Dental Clinic" |
| Gallery | same | Treatment room | "Dental treatment room at Cavity Avengers Dental Clinic, Uttam Nagar" |
| About feature | `featurePhotos.about` | Clinic interior, landscape | Describe what's in the photo |
| Doctor | `business.doctor.photo` | Portrait, plain background, 4:5 | "Dr [Name], dentist at Cavity Avengers Dental Clinic" |

**Adding a photo:** export it as WebP or AVIF, about 1600px on the long edge and under 300 KB. Save it to `public/images/clinic/`, add an entry to the config, and add a row to this table with its source and permission. `next/image` handles responsive sizes and lazy loading. Once `clinicPhotos` has entries, the homepage gallery section and the `/gallery/` page index switch on automatically.

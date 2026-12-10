# Business research: Cavity Avengers Dental Clinic

Research date: 10 December 2026. Method: web search plus the lead-research brief.

**Research limits.** From the build environment, Google Maps, Justdial, Mappls and other directory sites could not be opened directly (network policy). Everything below therefore comes from search-engine result snippets, the brief, and coordinates encoded in a Mappls listing URL. Treat "verified" as "consistent across independent sources", not "confirmed by the clinic". The owner should confirm every item.

## Verified information (used on the site)

| Fact | Value | Sources |
|---|---|---|
| Name | Cavity Avengers Dental Clinic | Brief; Justdial; Mappls; WorldOrgs |
| Address | Shop No. 2, Block F, 2/28, Pipal Chowk, Near Sanjeevani Public School, Mohan Garden, Uttam Nagar, Delhi 110059 | Brief; Mappls ("Shop Number-2, 28, Pipal Chowk, Near Sanjeevani Public School, Mohan Garden, Block F"); Justdial listing title ("Near Sanjeevani Public School, Near Peepal Chowk, Uttam Nagar") |
| Phone | +91 90150 90371 | Brief (search engines did not index the number) |
| Category | Dental clinic | All listings |

## Unverified information (NOT published)

| Item | What was found | Why it's not used |
|---|---|---|
| Google rating / review count | Brief: ~807 Google reviews. Justdial snippets: 4.9★ from 575, and later 632, ratings. | Google profile could not be opened to re-check. Justdial ratings are not Google ratings. Set `business.googleRating` in `src/config/business.ts` after checking. |
| Opening hours | One Justdial snippet says "Open 24 Hrs". | Implausible for a dental clinic and unconfirmed. The site says "call to confirm timings". |
| Years in practice | Justdial: "12 Years in Healthcare". | Single directory source. |
| Doctor | A patient review snippet mentions "Dr. Ajit" performing a root canal. | No full name, qualifications or registration. Nothing published. |
| Root canal treatment | Same review snippet. | Patient anecdote, not a service confirmation. |
| Treatment list (16 pages) | None of the treatments are confirmed by the clinic. | **Published at the site owner's request** as treatments a general dental clinic typically offers. Every treatment page and the treatments index ask patients to confirm availability. Set any treatment the clinic doesn't offer to `status: "draft"`. |
| Block letter | One directory (WorldOrgs) lists "F-2/28, Pipal Wala Rd, Block L". | Conflicts with the brief and Mappls (Block F). Block F is used. |
| "ISO certified" | One directory entry, with a different (Kiran Garden Road) address. | Likely a different/outdated entry. Not used. |
| Coordinates | 28.627324, 77.039223 (Mappls) | Not cross-checked with Google; kept in config only, not in structured data. |
| Website / social profiles / email | None found. | No social links or email shown. |

## Owner confirmation required

- [ ] Google Business Profile share link and Place ID (replaces the name-and-address map search).
- [ ] Current Google rating and review count (with the date checked).
- [ ] Opening hours for each day, including Sunday and holidays.
- [ ] Clinic email address for enquiry notifications (and whether to show it publicly).
- [ ] Doctor(s): full name, qualifications, Dental Council registration no., experience, areas of interest, short bio, photograph and publication consent.
- [ ] Which of the 16 published treatments the clinic actually offers (unpublish the rest in `src/config/treatments.ts`), plus any not listed.
- [ ] Approval of the general treatment copy on each confirmed treatment page.
- [ ] Official Instagram / Facebook / YouTube profiles, if any.
- [ ] Clinic photographs (exterior, reception, waiting area, treatment room; team only with consent) and written permission to use them.
- [ ] Approval of homepage and About wording (it describes the clinic in general terms only).
- [ ] Preferred domain name.
- [ ] Who receives and handles website enquiries, and how quickly.

## Search queries run

- "Cavity Avengers Dental Clinic Mohan Garden Uttam Nagar"
- "Cavity Avengers" dental clinic Delhi doctor
- "9015090371" OR "90150 90371" dental clinic (no matches)
- Cavity Avengers Dental Clinic Uttam Nagar Dr instagram OR facebook OR practo (no profiles found)

Source URLs (not reachable from the build environment, known from search results):

- Justdial: https://www.justdial.com/Delhi/Cavity-Avengers-Dental-Clinic-Near-Sanjeevani-Public-School-Near-Peepal-Chowkh-Uttam-Nagar/011PXX11-XX11-171004182102-T6E5_BZDET/reviews
- Mappls: https://www.mappls.com/place-cavity+avengers+dental+clinic-pipal+wala+road-block+f2-mohan+garden-new+delhi-delhi-110059-2947W1
- WorldOrgs: https://in.worldorgs.com/catalog/new-delhi/museum/cavity-avengers-dental-clinic

## Doctor profile (supplied December 2026)

Dr. Ajit Singh, BDS (PGIMS, Rohtak), MDS in Periodontology and Implantology (SGT University), periodontal surgeon and oral implantologist. Source: his profile card, supplied by the site owner. The text was lightly edited for grammar. Two items were left out or softened because they could not be stated clearly or checked:

- "First dentist who incorporated endomotor, RVG and dental loupes in Uttam Nagar region": an unverifiable superlative. The site says he uses this equipment.
- "Honoured as the youngest US for paper presentation…": the wording is unclear, so the site says he was honoured for a paper presentation. Restore "youngest …" if the clinic confirms the exact title.

Registration number and years of experience were not supplied.

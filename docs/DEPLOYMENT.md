# Deployment guide

## 1. GitHub

```bash
git remote add origin git@github.com:<account>/cavity-avengers.git
git push -u origin main
```

## 2. Supabase (appointment storage)

1. Create a project at supabase.com. Choose the **Mumbai (ap-south-1)** region to keep data close to the clinic.
2. Open **SQL Editor**, paste `supabase/schema.sql` and run it. It's safe to run again.
3. In **Project Settings → API**, copy the **Project URL** and the **service_role** key.
4. Clinic staff view enquiries in **Table Editor → appointments** and update `status` (`new` → `contacted` → `confirmed`, `cancelled` or `spam`). Invite staff under **Organization → Members**.

The table has Row Level Security enabled with no public policies, so public API keys can't read or write it. Only the website's server writes to it, using the service-role key.

## 3. Resend (email notification, optional but recommended)

1. Create an account at resend.com and verify the clinic's domain (DNS records).
2. Create an API key.
3. Set `EMAIL_FROM` (an address on the verified domain) and `CLINIC_NOTIFICATION_EMAIL` (the clinic's confirmed inbox).

## 4. Vercel

1. **Add New → Project**, then import the GitHub repo. The framework is detected as Next.js.
2. Under **Settings → Environment Variables**, add the variables from `.env.example` for Production:
   - `NEXT_PUBLIC_SITE_URL` = the final domain, e.g. `https://www.yourclinic.in`
   - `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY`, `EMAIL_FROM`, `CLINIC_NOTIFICATION_EMAIL`
   - `SHOW_UNVERIFIED_CONTENT` = `false` (or leave unset)
3. Deploy. **Redeploy after changing any variable.** Pages are prerendered, so values are read at build time.
4. **Settings → Domains**: add the domain and follow the DNS instructions.

### Private owner-review preview

To show the clinic owner the draft treatment, doctor and gallery content, set `SHOW_UNVERIFIED_CONTENT=true` for the **Preview** environment only. Preview builds then show yellow "Draft" banners, mark pages `noindex`, and serve a `robots.txt` that blocks all crawling. Turn on Vercel's Deployment Protection so only people with the link can view it.

## 5. After launch

- **Google Search Console**: add the domain property, or use the HTML-tag method by setting `GOOGLE_SITE_VERIFICATION` and redeploying. Then submit `https://<domain>/sitemap.xml`.
- **Google Business Profile**: add the website URL to the profile.
- Test the form once in production and check that the row and the email arrive.

## Other hosts

The project is a standard Next.js app (`npm run build && npm start`, Node 20+). It runs on any Node host that supports Next.js 16, such as Netlify, Render, Railway or a VPS. It is not a static export, because the enquiry API needs a server.

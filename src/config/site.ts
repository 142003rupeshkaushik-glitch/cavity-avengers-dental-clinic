/**
 * Site-wide settings that come from the environment.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

/**
 * When true, content marked `draft` (unconfirmed treatments etc.) is rendered
 * with a visible "awaiting clinic confirmation" banner and `noindex`.
 * Use ONLY on private preview deployments for the clinic owner's review.
 * Must be false in production.
 */
export const showDrafts = process.env.SHOW_UNVERIFIED_CONTENT === "true";

/** The online enquiry form stores submissions only when Supabase is configured. */
export const bookingEnabled = Boolean(
  process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY,
);

/** Fixed content date used for sitemap lastModified (avoids per-request rendering). */
export const contentUpdated = "2026-12-10";

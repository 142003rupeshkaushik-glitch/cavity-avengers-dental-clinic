import type { MetadataRoute } from "next";
import { siteUrl, showDrafts } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // Preview deployments that show unconfirmed drafts must never be indexed.
  if (showDrafts) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

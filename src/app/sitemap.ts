import type { MetadataRoute } from "next";
import { siteUrl, contentUpdated } from "@/config/site";
import { publishedTreatments } from "@/config/treatments";
import { business } from "@/config/business";
import { clinicPhotos } from "@/config/gallery";

/** Only indexable, published pages. Drafts and thin placeholder pages are excluded. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(contentUpdated);
  const paths: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/book-appointment/", priority: 0.9 },
    { path: "/treatments/", priority: 0.8 },
    { path: "/contact/", priority: 0.8 },
    { path: "/about/", priority: 0.7 },
    { path: "/patient-reviews/", priority: 0.5 },
    { path: "/privacy-policy/", priority: 0.2 },
    ...(business.doctor ? [{ path: "/our-doctor/", priority: 0.7 }] : []),
    ...(clinicPhotos.length ? [{ path: "/gallery/", priority: 0.5 }] : []),
    ...publishedTreatments().map((t) => ({ path: `/treatments/${t.slug}/`, priority: 0.8 })),
  ];
  return paths.map(({ path, priority }) => ({ url: `${siteUrl}${path}`, lastModified, priority }));
}

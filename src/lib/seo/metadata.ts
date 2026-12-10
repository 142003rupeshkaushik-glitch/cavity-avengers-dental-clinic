import type { Metadata } from "next";
import { business } from "@/config/business";
import { siteUrl } from "@/config/site";

type Args = {
  title: string;
  description: string;
  path: string; // must start and end with "/"
  noindex?: boolean;
  absoluteTitle?: boolean;
};

export function buildMetadata({ title, description, path, noindex, absoluteTitle }: Args): Metadata {
  const url = `${siteUrl}${path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${business.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: business.name,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
  };
}

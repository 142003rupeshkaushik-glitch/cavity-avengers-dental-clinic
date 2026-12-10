/**
 * JSON-LD builders. Only verified values from config are emitted: no ratings,
 * hours, prices, qualifications or coordinates until they are confirmed.
 */
import { business, links } from "@/config/business";
import { siteUrl } from "@/config/site";
import type { Treatment } from "@/config/treatments";

const orgId = `${siteUrl}/#clinic`;

export function clinicSchema() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": orgId,
    name: business.name,
    url: `${siteUrl}/`,
    telephone: business.phone.tel,
    image: `${siteUrl}/opengraph-image/`,
    logo: `${siteUrl}/icon.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${business.address.line1}, ${business.address.line2}`,
      addressLocality: `${business.address.locality}, New Delhi`,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    hasMap: links.maps,
    areaServed: ["Mohan Garden", "Uttam Nagar", "West Delhi"].map((name) => ({ "@type": "Place", name })),
  };
  if (business.email) data.email = business.email;
  if (business.social.length) data.sameAs = business.social.map((s) => s.href);
  if (business.openingHours?.length) {
    data.openingHoursSpecification = business.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    }));
  }
  return data;
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: business.name,
    inLanguage: "en-IN",
    publisher: { "@id": orgId },
  };
}

export function breadcrumbSchema(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${siteUrl}${c.href}`,
    })),
  };
}

/** Only called for published treatments. */
export function treatmentSchema(t: Treatment) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.name,
    serviceType: t.name,
    description: t.short,
    url: `${siteUrl}/treatments/${t.slug}/`,
    provider: { "@id": orgId },
    areaServed: { "@type": "Place", name: "Uttam Nagar, New Delhi" },
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

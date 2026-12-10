/**
 * Business facts for Cavity Avengers Dental Clinic.
 *
 * RULE: only facts that have been verified go here as values. Anything not yet
 * confirmed by the clinic stays `null` / empty, and the UI hides it. See
 * docs/BUSINESS-RESEARCH.md for the source of every value below.
 */

export type OpeningHours = {
  /** Schema.org day names, e.g. ["Monday", "Tuesday"] */
  days: string[];
  opens: string; // "10:00"
  closes: string; // "20:00"
};

export type Doctor = {
  name: string;
  qualifications: string;
  registration: string; // e.g. "Delhi Dental Council Reg. No. …"
  experience: string;
  specialisations: string[];
  bio: string[];
  photo: string | null; // path under /public
};

export type SocialLink = { label: string; href: string };

export const business = {
  name: "Cavity Avengers Dental Clinic",
  shortName: "Cavity Avengers",
  /** Verified: lead research + Mappls + Justdial listing (same address). */
  address: {
    line1: "Shop No. 2, Block F, 2/28, Pipal Chowk",
    line2: "Near Sanjeevani Public School, Mohan Garden",
    locality: "Uttam Nagar",
    region: "Delhi",
    postalCode: "110059",
    country: "IN",
  },
  /** Verified: lead research phone number. */
  phone: {
    display: "+91 90150 90371",
    tel: "+919015090371",
    whatsapp: "919015090371",
  },
  whatsappMessage:
    "Hello Cavity Avengers Dental Clinic, I would like to enquire about booking a dental appointment. Please share the available appointment details.",

  /**
   * Coordinates from the Mappls (MapmyIndia) listing for this clinic.
   * Not yet cross-checked against the Google Business Profile, so they are
   * NOT published in structured data. Kept here for reference.
   */
  geo: { lat: 28.627324, lng: 77.039223, source: "Mappls listing", verified: false },

  /**
   * Google Maps. Until the clinic shares its Google Business Profile link /
   * Place ID, the map searches for the exact name + full address.
   * Replace `googleMapsUrl` with the profile's share link once confirmed.
   */
  googleMapsUrl: null as string | null,
  googlePlaceId: null as string | null,

  /** OWNER CONFIRMATION REQUIRED — hidden while null. */
  email: null as string | null,
  openingHours: null as OpeningHours[] | null,
  /** Re-verify on the live Google profile before setting. Hidden while null. */
  googleRating: null as { rating: number; count: number; checkedOn: string } | null,
  /** Only verified, clinic-owned profiles. */
  social: [] as SocialLink[],
  doctor: null as Doctor | null,
  foundedYear: null as number | null,
} as const;

export const fullAddress = [
  business.address.line1,
  business.address.line2,
  `${business.address.locality}, ${business.address.region} ${business.address.postalCode}`,
].join(", ");

const mapsQuery = encodeURIComponent(
  `${business.name}, ${business.address.line1}, Mohan Garden, Uttam Nagar, Delhi ${business.address.postalCode}`,
);

export const links = {
  tel: `tel:${business.phone.tel}`,
  whatsapp: `https://wa.me/${business.phone.whatsapp}?text=${encodeURIComponent(business.whatsappMessage)}`,
  whatsappWith: (text: string) =>
    `https://wa.me/${business.phone.whatsapp}?text=${encodeURIComponent(text)}`,
  maps: business.googleMapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
  mapEmbed: `https://maps.google.com/maps?q=${mapsQuery}&z=17&output=embed`,
  googleReviews: business.googleMapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  email: business.email ? `mailto:${business.email}` : null,
};

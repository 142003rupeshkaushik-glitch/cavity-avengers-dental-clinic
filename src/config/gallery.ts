/**
 * Clinic photographs. Add ONLY photographs supplied or approved by the clinic.
 * Put the file in /public/images/clinic/ (WebP or AVIF, ~1600px on the long
 * edge) and add an entry. Record every file in docs/ASSET-MANIFEST.md.
 *
 * While this list is empty, the gallery section is hidden on the homepage and
 * the /gallery/ page explains that photographs are on the way (noindex).
 */
export type ClinicPhoto = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** "Supplied by clinic", "Clinic Instagram (permission given)", … */
  source: string;
  /** CSS object-position for cropped frames, e.g. "30% center". */
  position?: string;
};

export const clinicPhotos: ClinicPhoto[] = [];

/** Optional hero / about photographs, also clinic-supplied only. */
export const featurePhotos: { about: ClinicPhoto | null } = {
  about: {
    src: "/images/clinic/dr-ajit-singh-treating-patient.webp",
    alt: "Dr. Ajit Singh and an assistant treating a patient in the dental chair",
    caption: "Dr. Ajit Singh at work",
    width: 1600,
    height: 1017,
    source: "Supplied by the site owner (cropped and enhanced)",
    position: "32% center",
  },
};

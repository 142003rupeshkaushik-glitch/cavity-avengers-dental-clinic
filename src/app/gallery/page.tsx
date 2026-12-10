import { MapPin } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { FinalCta } from "@/components/sections/FinalCta";
import { NeighbourhoodArt } from "@/components/illustrations/NeighbourhoodArt";
import { ButtonLink } from "@/components/ui/Button";
import { DraftBanner } from "@/components/ui/DraftBanner";
import { clinicPhotos } from "@/config/gallery";
import { links } from "@/config/business";
import { showDrafts } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";

const hasPhotos = clinicPhotos.length > 0;

export const metadata = buildMetadata({
  title: "Clinic Gallery",
  description: "Photographs of Cavity Avengers Dental Clinic at Pipal Chowk, Mohan Garden, Uttam Nagar, Delhi.",
  path: "/gallery/",
  noindex: !hasPhotos,
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Gallery", href: "/gallery/" }]}
        title="Inside the clinic"
        lead={
          hasPhotos
            ? "A look around Cavity Avengers Dental Clinic in Mohan Garden."
            : "Photographs of the clinic are on their way. We only show pictures of the real clinic here, never stock images, so this page fills up once they’re ready."
        }
      >
        {!hasPhotos && (
          <div className="grid gap-6">
            {showDrafts && <DraftBanner>Needed from the clinic: photos of the exterior, reception, waiting area and treatment room (and team, with consent). See docs/ASSET-MANIFEST.md.</DraftBanner>}
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={links.maps} variant="dark" icon={<MapPin aria-hidden="true" className="size-4" />}>See the clinic on Google Maps</ButtonLink>
            </div>
          </div>
        )}
      </PageHero>
      <section className="container-x pb-24">
        {hasPhotos ? (
          <GalleryGrid photos={clinicPhotos} />
        ) : (
          <div className="shield mx-auto aspect-[400/440] max-w-md"><NeighbourhoodArt className="size-full" /></div>
        )}
      </section>
      <FinalCta />
    </>
  );
}

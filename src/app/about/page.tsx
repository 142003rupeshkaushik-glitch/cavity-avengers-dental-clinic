import Image from "next/image";
import { Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { LocationSection } from "@/components/sections/LocationSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { EnquirySteps } from "@/components/sections/EnquirySteps";
import { NeighbourhoodArt } from "@/components/illustrations/NeighbourhoodArt";
import { LogoMark } from "@/components/brand/Logo";
import { RevealFrame } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { featurePhotos } from "@/config/gallery";
import { links } from "@/config/business";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "About Our Dental Clinic in Mohan Garden",
  description:
    "About Cavity Avengers Dental Clinic, a dental clinic at Pipal Chowk, Mohan Garden, Uttam Nagar, near Sanjeevani Public School in West Delhi.",
  path: "/about/",
});

export default function AboutPage() {
  const photo = featurePhotos.about;
  return (
    <>
      <PageHero
        crumbs={[{ label: "About", href: "/about/" }]}
        title="A dental clinic for Mohan Garden and Uttam Nagar"
        lead="Cavity Avengers Dental Clinic is at Pipal Chowk in Block F, Mohan Garden, near Sanjeevani Public School: easy to reach for families across Uttam Nagar and West Delhi."
        visual={
          <RevealFrame>
            <div className="shield relative aspect-[400/440]">
              {photo ? <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" style={{ objectPosition: photo.position ?? "center" }} /> : <NeighbourhoodArt className="size-full" />}
            </div>
          </RevealFrame>
        }
      />

      <section className="section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <LogoMark className="h-28 w-auto" />
          </div>
          <div className="lg:col-span-8">
            <h2 className="t-h2 max-w-[20ch]">Why “Cavity Avengers”?</h2>
            <div className="mt-6 grid gap-5 text-charcoal-soft measure">
              <p className="t-lead">
                Because good dental care is mostly about protection: stopping small problems before they turn into big ones,
                and looking after teeth so they look after you.
              </p>
              <p>
                The shield in our mark stands for that idea. Behind the name is a neighbourhood clinic you can call,
                message or walk into, where your questions get straight answers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="visit-title" className="section-y">
        <div className="container-x">
          <h2 id="visit-title" className="t-h2 mb-10 max-w-[22ch]">From first message to your visit</h2>
          <EnquirySteps tone="white" />
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/book-appointment/">Book an appointment</ButtonLink>
            <ButtonLink href={links.tel} variant="outline" icon={<Phone aria-hidden="true" className="size-4" />}>Call the clinic</ButtonLink>
          </div>
        </div>
      </section>

      <LocationSection />
      <FinalCta />
    </>
  );
}

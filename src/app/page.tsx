import Link from "next/link";
import Image from "next/image";
import { MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { ButtonLink } from "@/components/ui/Button";
import { RevealFrame } from "@/components/ui/Reveal";
import { DraftBanner } from "@/components/ui/DraftBanner";
import { TreatmentsGrid } from "@/components/treatments/TreatmentsGrid";
import { EnquirySteps } from "@/components/sections/EnquirySteps";
import { ReviewsPanel } from "@/components/sections/ReviewsPanel";
import { DoctorProfile } from "@/components/sections/DoctorProfile";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { LocationSection } from "@/components/sections/LocationSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { business, links } from "@/config/business";
import { clinicPhotos, featurePhotos } from "@/config/gallery";
import { featuredTreatments, treatmentsByCategory, visibleTreatments } from "@/config/treatments";
import { showDrafts } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Cavity Avengers Dental Clinic | Dentist in Mohan Garden, Uttam Nagar",
  absoluteTitle: true,
  description:
    "Dental clinic at Pipal Chowk, Mohan Garden, Uttam Nagar, West Delhi. Call +91 90150 90371, message on WhatsApp, or send an appointment enquiry online.",
  path: "/",
});

export default function HomePage() {
  const items = featuredTreatments();
  const total = visibleTreatments().length;
  const aboutPhoto = featurePhotos.about;

  return (
    <>
      {/* B — Hero */}
      <section className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="relative z-10 lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 t-small font-medium">
              <MapPin aria-hidden="true" className="size-4 text-cyan-ink" />
              Pipal Chowk, Mohan Garden, Uttam Nagar
            </p>
            <h1 className="t-display mt-7 max-w-[11ch]">
              Your smile deserves a little more love.
            </h1>
            <p className="t-lead measure mt-7 text-charcoal-soft">
              Discover patient-focused dental care at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/book-appointment/">Book an appointment</ButtonLink>
              <ButtonLink href={links.tel} variant="outline" icon={<Phone aria-hidden="true" className="size-4" />}>
                Call the clinic
              </ButtonLink>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* C — Trust: verified facts only */}
      <section aria-label="Clinic at a glance" className="bg-white">
        <ul className="container-x grid divide-y divide-ivory-line md:grid-cols-3 md:divide-x md:divide-y-0">
          <li className="flex gap-4 py-7 md:pr-8">
            <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-cyan-ink" />
            <div>
              <p className="font-semibold">Near Sanjeevani Public School</p>
              <p className="t-small text-muted">Shop No. 2, Block F, Mohan Garden</p>
            </div>
          </li>
          <li className="flex gap-4 py-7 md:px-8">
            <MessageCircle aria-hidden="true" className="mt-1 size-5 shrink-0 text-cyan-ink" />
            <div>
              <p className="font-semibold">Call or WhatsApp</p>
              <p className="t-small text-muted"><a href={links.tel} className="hover:text-charcoal hover:underline">{business.phone.display}</a></p>
            </div>
          </li>
          <li className="flex gap-4 py-7 md:pl-8">
            <ShieldCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-cyan-ink" />
            <div>
              <p className="font-semibold">
                {business.googleRating
                  ? `Rated ${business.googleRating.rating.toFixed(1)} on Google`
                  : "Reviewed by patients on Google"}
              </p>
              <p className="t-small text-muted">
                <a href={links.googleReviews} target="_blank" rel="noopener noreferrer" className="hover:text-charcoal hover:underline">
                  Read the reviews
                </a>
              </p>
            </div>
          </li>
        </ul>
      </section>

      {/* D — About */}
      <section aria-labelledby="about-title" className="section-y">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <RevealFrame className="order-2 lg:order-1 lg:col-span-5">
            <div className="shield relative aspect-[400/440] bg-pale-cyan">
              <Image
                src={aboutPhoto?.src ?? "/images/stock/hero-dentist-patient.webp"}
                alt={aboutPhoto?.alt ?? "Dentist chatting with a smiling patient in the dental chair"}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
                style={{ objectPosition: aboutPhoto?.position ?? "28% center" }}
              />
            </div>
          </RevealFrame>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <h2 id="about-title" className="t-h2 max-w-[18ch]">A neighbourhood dental clinic, right at Pipal Chowk.</h2>
            <div className="mt-7 grid gap-5 text-charcoal-soft measure t-lead">
              <p>
                Cavity Avengers Dental Clinic sits in Block F, Mohan Garden, a short walk from Sanjeevani Public School,
                serving families across Uttam Nagar and West Delhi.
              </p>
              <p className="text-[1.0625rem]">
                The name is a promise to defend your teeth. Whether you need a routine check-up or have a tooth that’s
                bothering you, start with a call or a message and the clinic will guide you from there.
              </p>
            </div>
            <Link href="/about/" className="prose-link mt-8 inline-block font-semibold">More about the clinic</Link>
          </div>
        </div>
      </section>

      {/* E — Treatments */}
      <section aria-labelledby="treatments-title" className="section-y bg-cyan/35">
        <div className="container-x">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 id="treatments-title" className="t-h2">Treatments</h2>
              <p className="t-lead mt-4 measure text-charcoal-soft">
                From routine check-ups to implants and braces: plain-language guides to {total} treatments, so you know what to expect before you come in.
              </p>
            </div>
            {items.length > 0 && <ButtonLink href="/treatments/" variant="outline">See all {total} treatments</ButtonLink>}
          </div>
          {showDrafts && items.some((t) => t.status === "draft") && (
            <div className="mb-6"><DraftBanner>Treatments marked “Draft” are hidden on the live site until the clinic confirms it offers them.</DraftBanner></div>
          )}
          <TreatmentsGrid items={items} />
          <nav aria-label="Treatment categories" className="mt-10">
            <ul className="flex flex-wrap gap-2">
              {treatmentsByCategory().map((c) => (
                <li key={c.id}>
                  <Link href={`/treatments/#${c.id}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-[0.95rem] font-medium transition-colors hover:bg-charcoal hover:text-ivory">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* F — How it works / why it’s easy */}
      <section aria-labelledby="steps-title" className="section-y">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 id="steps-title" className="t-h2 lg:col-span-6">Getting an appointment is simple.</h2>
            <p className="t-lead text-charcoal-soft lg:col-span-5 lg:col-start-8 lg:self-end">
              No logins and no waiting on hold. Choose the way that suits you and the clinic takes it from there.
            </p>
          </div>
          <div className="mt-12"><EnquirySteps /></div>
        </div>
      </section>

      {/* G — Doctor (only when confirmed) */}
      {business.doctor ? (
        <section aria-label="Meet the dentist" className="section-y bg-white">
          <div className="container-x"><DoctorProfile doctor={business.doctor} compact /></div>
        </section>
      ) : showDrafts ? (
        <section className="container-x pb-10"><DraftBanner>Doctor section: hidden until the clinic supplies the dentist’s name, qualifications, registration and photo.</DraftBanner></section>
      ) : null}

      {/* H — Gallery (only with clinic-supplied photos) */}
      {clinicPhotos.length > 0 ? (
        <section aria-labelledby="gallery-title" className="section-y">
          <div className="container-x">
            <div className="mb-10 flex items-end justify-between gap-6">
              <h2 id="gallery-title" className="t-h2">Inside the clinic</h2>
              <ButtonLink href="/gallery/" variant="outline">View gallery</ButtonLink>
            </div>
            <GalleryGrid photos={clinicPhotos} limit={5} />
          </div>
        </section>
      ) : showDrafts ? (
        <section className="container-x pb-10"><DraftBanner>Gallery section: hidden until the clinic supplies its own photographs.</DraftBanner></section>
      ) : null}

      {/* I — Reviews */}
      <section className="container-x">
        <ReviewsPanel />
      </section>

      {/* J — Location */}
      <LocationSection />

      {/* K — Final CTA */}
      <FinalCta />
    </>
  );
}

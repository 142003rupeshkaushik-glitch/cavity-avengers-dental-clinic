import Link from "next/link";
import { Info, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { TreatmentCard } from "@/components/treatments/TreatmentCard";
import { TreatmentsPending } from "@/components/treatments/TreatmentsGrid";
import { EnquirySteps } from "@/components/sections/EnquirySteps";
import { FinalCta } from "@/components/sections/FinalCta";
import { DraftBanner } from "@/components/ui/DraftBanner";
import { treatmentsByCategory, visibleTreatments } from "@/config/treatments";
import { business, links } from "@/config/business";
import { showDrafts } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Dental Treatments in Uttam Nagar",
  description:
    "Dental treatments at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar: check-ups, cleaning, fillings, root canals, crowns, implants, braces, whitening and more.",
  path: "/treatments/",
});

export default function TreatmentsPage() {
  const groups = treatmentsByCategory();
  const total = visibleTreatments().length;
  return (
    <>
      <PageHero
        crumbs={[{ label: "Treatments", href: "/treatments/" }]}
        title="Dental treatments, explained plainly"
        lead={`${total} treatments, from routine check-ups to implants and braces. Each guide explains what the treatment is, when it’s usually needed and what happens, so you can walk in knowing what to expect.`}
      >
        {groups.length > 0 && (
          <nav aria-label="Jump to a category">
            <ul className="flex flex-wrap gap-2">
              {groups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-[0.95rem] font-medium transition-colors hover:bg-charcoal hover:text-ivory">
                    {g.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </PageHero>

      <div className="container-x pb-8">
        <p className="flex items-start gap-3 rounded-[var(--radius-chip)] bg-pale-cyan px-5 py-4 t-small">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>
            Not sure which treatment you need? You don’t have to know. Book a{" "}
            <Link href="/treatments/dental-checkup/" className="prose-link">check-up</Link> or{" "}
            <a href={links.tel} className="prose-link">call {business.phone.display}</a>, and please confirm the availability of a specific treatment with the clinic when you enquire.
          </span>
        </p>
        {showDrafts && groups.some((g) => g.items.some((t) => t.status === "draft")) && (
          <div className="mt-6"><DraftBanner>Cards marked “Draft” are hidden on the live site.</DraftBanner></div>
        )}
      </div>

      {groups.length === 0 ? (
        <section className="container-x pb-20"><TreatmentsPending /></section>
      ) : (
        groups.map((g, gi) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className={`scroll-mt-28 py-14 sm:py-20 ${gi % 2 === 0 ? "bg-cyan/20" : ""}`}>
            <div className="container-x">
              <div className="mb-10 grid gap-4 lg:grid-cols-12">
                <h2 id={`${g.id}-title`} className="t-h2 lg:col-span-6">{g.name}</h2>
                <p className="t-lead text-charcoal-soft lg:col-span-5 lg:col-start-8 lg:self-end">{g.blurb}</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((t) => (
                  <li key={t.slug}><TreatmentCard t={t} /></li>
                ))}
              </ul>
            </div>
          </section>
        ))
      )}

      <section aria-labelledby="how-title" className="container-x py-20 sm:py-28">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="how-title" className="t-h2">How to enquire</h2>
          <a href={links.tel} className="inline-flex items-center gap-2 font-semibold underline decoration-2 underline-offset-4 decoration-cyan-deep">
            <Phone aria-hidden="true" className="size-4" /> {business.phone.display}
          </a>
        </div>
        <EnquirySteps tone="white" />
      </section>
      <FinalCta />
    </>
  );
}

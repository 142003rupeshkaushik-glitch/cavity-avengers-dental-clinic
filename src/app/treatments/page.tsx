import { PageHero } from "@/components/sections/PageHero";
import { TreatmentsGrid } from "@/components/treatments/TreatmentsGrid";
import { EnquirySteps } from "@/components/sections/EnquirySteps";
import { FinalCta } from "@/components/sections/FinalCta";
import { DraftBanner } from "@/components/ui/DraftBanner";
import { visibleTreatments } from "@/config/treatments";
import { showDrafts } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Dental Treatments in Uttam Nagar",
  description:
    "Guides to dental treatments at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar. Learn what each involves and send an appointment enquiry.",
  path: "/treatments/",
});

export default function TreatmentsPage() {
  const items = visibleTreatments();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Treatments", href: "/treatments/" }]}
        title="Dental treatments, explained plainly"
        lead="What each treatment is, when it’s usually considered and what happens during it. Your dentist will advise what suits you after an examination."
      />
      <section aria-labelledby="guides-title" className="container-x pb-20">
        <h2 id="guides-title" className="sr-only">Treatment guides</h2>
        {showDrafts && items.some((t) => t.status === "draft") && (
          <div className="mb-6"><DraftBanner>Cards marked “Draft” are hidden on the live site until the clinic confirms it offers that treatment.</DraftBanner></div>
        )}
        <TreatmentsGrid items={items} />
      </section>
      <section aria-labelledby="how-title" className="container-x pb-20 sm:pb-28">
        <h2 id="how-title" className="t-h2 mb-10">How to enquire</h2>
        <EnquirySteps tone="white" />
      </section>
      <FinalCta />
    </>
  );
}

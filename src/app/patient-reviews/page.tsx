import { PageHero } from "@/components/sections/PageHero";
import { ReviewsPanel } from "@/components/sections/ReviewsPanel";
import { FinalCta } from "@/components/sections/FinalCta";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Patient Reviews",
  description:
    "Read patient reviews of Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar, on Google, and find out how to share your own experience.",
  path: "/patient-reviews/",
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Patient reviews", href: "/patient-reviews/" }]}
        title="What patients say"
        lead="Reviews are written by patients on Google. We link to them rather than copying selected quotes, so you can read every review, in full, where it was posted."
      />
      <section className="container-x pb-20"><ReviewsPanel /></section>
      <section className="container-x grid gap-10 pb-24 lg:grid-cols-12">
        <h2 className="t-h2 lg:col-span-5">Leaving a review</h2>
        <div className="grid gap-5 text-charcoal-soft measure lg:col-span-7">
          <p className="t-lead">If you’ve visited the clinic, a short, honest review helps neighbours decide where to go.</p>
          <p>
            Open the clinic’s listing on Google Maps, choose “Reviews”, then “Write a review”. Please don’t include
            personal medical details you wouldn’t want to be public.
          </p>
          <p className="t-small">
            Every patient’s experience is different. Reviews describe individual visits and are not a promise of any
            particular result.
          </p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

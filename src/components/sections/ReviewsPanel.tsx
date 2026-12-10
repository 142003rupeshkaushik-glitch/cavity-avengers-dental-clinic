import { Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { business, links } from "@/config/business";

/**
 * No testimonials are reproduced here: reviews stay on Google, in patients'
 * own words. The rating appears only once verified and set in config.
 */
export function ReviewsPanel() {
  const r = business.googleRating;
  return (
    <div className="grid items-center gap-10 rounded-[var(--radius-panel)] bg-aqua p-8 sm:p-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h2 className="t-h2">Hear it from patients</h2>
        <p className="t-lead mt-4 text-charcoal-soft measure">
          Patients of Cavity Avengers Dental Clinic share their experiences on Google. Read their reviews in their own
          words, or leave one after your visit.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={links.googleReviews} variant="dark">Read reviews on Google</ButtonLink>
          <ButtonLink href="/patient-reviews/" variant="outline">About patient reviews</ButtonLink>
        </div>
      </div>
      <div className="lg:col-span-5" aria-hidden={r ? undefined : true}>
        {r ? (
          <div className="rounded-[var(--radius-panel)] bg-white p-8">
            <p className="font-display text-[4.5rem] font-bold leading-none tracking-[-0.04em]">{r.rating.toFixed(1)}</p>
            <div className="mt-3 flex gap-1" aria-label={`Rated ${r.rating} out of 5 on Google`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} aria-hidden="true" className="size-5 fill-charcoal text-charcoal" />
              ))}
            </div>
            <p className="mt-3 t-small text-muted">From {r.count.toLocaleString("en-IN")} Google reviews, checked {r.checkedOn}.</p>
          </div>
        ) : (
          <div className="flex justify-center gap-2 sm:gap-3 lg:justify-end">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="grid size-11 place-items-center rounded-full bg-white sm:size-16" style={{ transform: `translateY(${[0, -10, -16, -10, 0][i]}px)` }}>
                <Star className="size-5 fill-yellow text-charcoal sm:size-6" strokeWidth={1.5} />
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { MessageCircle, Phone } from "lucide-react";
import type { Treatment } from "@/config/treatments";
import { TreatmentCard } from "./TreatmentCard";
import { ButtonLink } from "@/components/ui/Button";
import { business, links } from "@/config/business";

/**
 * Asymmetric grid: the first card is a feature tile spanning two rows on
 * desktop so the section never reads as a uniform card wall.
 */
export function TreatmentsGrid({ items }: { items: Treatment[] }) {
  if (items.length === 0) return <TreatmentsPending />;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((t, i) => (
        <li key={t.slug} className={i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}>
          <TreatmentCard t={t} large={i === 0} />
        </li>
      ))}
    </ul>
  );
}

/** Shown while no treatment has been confirmed by the clinic. */
export function TreatmentsPending() {
  return (
    <div className="grid gap-8 rounded-[var(--radius-panel)] bg-white p-8 sm:p-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h3 className="t-h3">Our full treatment list is being finalised</h3>
        <p className="mt-3 text-charcoal-soft measure">
          Have a toothache, a broken tooth, or a question about a check-up or cleaning? Call or WhatsApp the clinic,
          describe what’s bothering you, and the team will tell you whether they can help and when to come in.
        </p>
      </div>
      <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end lg:justify-center">
        <ButtonLink href={links.tel} variant="dark" icon={<Phone aria-hidden="true" className="size-4" />}>Call {business.phone.display}</ButtonLink>
        <ButtonLink href={links.whatsapp} variant="outline" icon={<MessageCircle aria-hidden="true" className="size-4" />}>Ask on WhatsApp</ButtonLink>
      </div>
    </div>
  );
}

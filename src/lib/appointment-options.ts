import { visibleTreatments } from "@/config/treatments";
import { GENERAL_OPTIONS } from "@/lib/validation/appointment";

export type Option = { value: string; label: string };

/** Options offered in the form = general options + treatments shown on the site. */
export function treatmentOptions(): Option[] {
  return [
    ...GENERAL_OPTIONS.map((o) => ({ value: o.value, label: o.label })),
    ...visibleTreatments().map((t) => ({ value: t.slug, label: t.name })),
  ];
}

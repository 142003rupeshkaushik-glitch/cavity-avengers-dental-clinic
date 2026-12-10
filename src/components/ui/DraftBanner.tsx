import { TriangleAlert } from "lucide-react";

/** Shown only in preview mode (SHOW_UNVERIFIED_CONTENT=true) on unconfirmed content. */
export function DraftBanner({ children }: { children?: React.ReactNode }) {
  return (
    <div role="note" className="flex items-start gap-3 rounded-[var(--radius-chip)] border-2 border-dashed border-charcoal bg-yellow/60 px-4 py-3 t-small text-charcoal">
      <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <p>
        <strong>Draft, awaiting clinic confirmation.</strong>{" "}
        {children ?? "This content is hidden on the live site until the clinic confirms it."}
      </p>
    </div>
  );
}

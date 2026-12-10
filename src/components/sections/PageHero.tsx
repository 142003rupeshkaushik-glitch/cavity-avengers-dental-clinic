import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";

/** Inner-page header: breadcrumb, H1, lead, optional visual on the right. */
export function PageHero({
  crumbs,
  title,
  lead,
  children,
  visual,
}: {
  crumbs: Crumb[];
  title: string;
  lead?: string;
  children?: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-14 pt-32 sm:pt-36 lg:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 size-72 rounded-full bg-pale-cyan sm:size-96" />
      <div className="container-x relative grid items-end gap-10 lg:grid-cols-12">
        <div className={visual ? "lg:col-span-7" : "lg:col-span-9"}>
          <Breadcrumbs items={crumbs} />
          <h1 className="t-h1 mt-6">{title}</h1>
          {lead && <p className="t-lead measure mt-6 text-charcoal-soft">{lead}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {visual && <div className="lg:col-span-5">{visual}</div>}
      </div>
    </section>
  );
}

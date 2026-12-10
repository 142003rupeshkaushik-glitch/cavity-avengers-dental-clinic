import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Treatment } from "@/config/treatments";
import { TreatmentArt } from "@/components/illustrations/TreatmentArt";

/** Whole card is one link; hover zooms the photo and turns the arrow. */
export function TreatmentCard({ t, large = false }: { t: Treatment; large?: boolean }) {
  return (
    <Link
      href={`/treatments/${t.slug}/`}
      className="group flex h-full flex-col rounded-[var(--radius-panel)] bg-white p-3 transition-shadow duration-300 hover:shadow-[0_20px_50px_-24px_rgba(37,43,45,0.45)]"
    >
      <div className={`shield-sm relative bg-pale-cyan ${large ? "aspect-[16/11] lg:aspect-auto lg:min-h-[20rem] lg:flex-1" : "aspect-[4/3]"}`}>
        {t.image ? (
          <Image
            src={t.image.src}
            alt={t.image.alt}
            fill
            sizes={large ? "(min-width: 1024px) 33vw, (min-width: 640px) 100vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            style={t.image.position ? { objectPosition: t.image.position } : undefined}
          />
        ) : (
          <TreatmentArt variant={t.art} className="absolute inset-0 size-full" />
        )}
        {t.status === "draft" && (
          <span className="absolute left-3 top-3 rounded-full bg-yellow px-2.5 py-1 text-xs font-semibold text-charcoal">Draft</span>
        )}
      </div>
      <div className={`flex flex-col px-3 pb-3 pt-5 ${large ? "lg:flex-none" : "flex-1"}`}>
        <h3 className={large ? "t-h2 !text-[clamp(1.6rem,1.2rem+1.4vw,2.3rem)]" : "t-h3"}>{t.name}</h3>
        <p className="mt-2 text-charcoal-soft">{t.short}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-semibold">
          Learn more<span className="sr-only"> about {t.name}</span>
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

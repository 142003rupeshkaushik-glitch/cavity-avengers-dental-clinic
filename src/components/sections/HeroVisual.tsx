import Image from "next/image";
import { LogoMark } from "@/components/brand/Logo";

/**
 * Hero composition: a representative photo in the shield frame, with brand
 * accents that settle in once on load (CSS only, so the photo — the LCP — is
 * never delayed or hidden).
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[5/5.6] w-full max-w-[34rem]">
      <div aria-hidden="true" className="hero-accent absolute right-0 top-[6%] h-[86%] w-[84%] rounded-[2.5rem] bg-cyan" style={{ animationDelay: "0ms" }} />
      <div aria-hidden="true" className="hero-accent absolute -left-2 bottom-[4%] size-24 rounded-full bg-yellow sm:size-28" style={{ animationDelay: "250ms" }} />
      <div className="shield absolute left-[4%] top-0 h-[92%] w-[82%] bg-pale-cyan shadow-[0_30px_60px_-30px_rgba(37,43,45,0.55)]">
        <Image
          src="/images/stock/about-consultation.webp"
          alt="Dentist laughing with a patient while explaining a treatment"
          fill
          priority
          sizes="(min-width: 1024px) 34rem, 90vw"
          className="object-cover"
          style={{ objectPosition: "55% center" }}
        />
      </div>
      <div aria-hidden="true" className="hero-badge absolute -right-1 bottom-[10%] grid size-24 place-items-center rounded-[1.75rem] bg-white shadow-[0_18px_40px_-18px_rgba(37,43,45,0.5)] sm:size-28" style={{ animationDelay: "450ms" }}>
        <LogoMark className="h-14 w-auto sm:h-16" />
      </div>
    </div>
  );
}

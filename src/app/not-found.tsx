import type { Metadata } from "next";
import { LogoMark } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[80vh] items-center gap-10 pb-20 pt-32 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="font-display text-7xl font-bold tracking-[-0.04em] text-cyan-ink">404</p>
        <h1 className="t-h1 mt-4">This page has gone missing.</h1>
        <p className="t-lead mt-5 measure text-charcoal-soft">The link may be old or mistyped. Head back home or get in touch with the clinic.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" variant="dark">Go to the homepage</ButtonLink>
          <ButtonLink href="/contact/" variant="outline">Contact the clinic</ButtonLink>
        </div>
      </div>
      <div className="hidden lg:col-span-5 lg:block"><LogoMark className="ml-auto h-80 w-auto opacity-90" /></div>
    </section>
  );
}

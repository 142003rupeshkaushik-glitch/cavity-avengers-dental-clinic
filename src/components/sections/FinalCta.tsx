import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { LogoMark } from "@/components/brand/Logo";
import { business, links } from "@/config/business";

export function FinalCta({
  title = "Ready to give your smile some attention?",
  text = "Connect with Cavity Avengers Dental Clinic to enquire about your dental appointment.",
}: { title?: string; text?: string }) {
  return (
    <section className="container-x pb-20 sm:pb-28">
      <div className="on-dark relative overflow-hidden rounded-[var(--radius-panel)] bg-charcoal px-6 py-14 text-ivory sm:px-12 sm:py-20 lg:px-20">
        <LogoMark tone="light" className="pointer-events-none absolute -bottom-16 -right-10 h-80 w-auto opacity-[0.08] sm:h-[26rem]" />
        <div className="relative max-w-2xl">
          <h2 className="t-h2">{title}</h2>
          <p className="t-lead mt-5 text-ivory/80">{text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/book-appointment/">Book your appointment</ButtonLink>
            <ButtonLink href={links.tel} variant="light" icon={<Phone aria-hidden="true" className="size-4" />}>
              Call {business.phone.display}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

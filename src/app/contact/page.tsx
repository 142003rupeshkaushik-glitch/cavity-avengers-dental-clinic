import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LocationSection } from "@/components/sections/LocationSection";
import { business, links } from "@/config/business";
import { buildMetadata } from "@/lib/seo/metadata";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Contact Us | Dentist near Pipal Chowk, Uttam Nagar",
  description:
    "Contact Cavity Avengers Dental Clinic: call or WhatsApp +91 90150 90371, or visit Shop No. 2, Block F, Pipal Chowk, Mohan Garden, Uttam Nagar, Delhi 110059.",
  path: "/contact/",
});

const ways = [
  { icon: Phone, title: "Call the clinic", body: business.phone.display, href: links.tel, label: "Call now" },
  { icon: MessageCircle, title: "WhatsApp", body: "Send a message any time", href: links.whatsapp, label: "Open WhatsApp" },
  { icon: CalendarCheck, title: "Online enquiry", body: "Request an appointment time", href: "/book-appointment/", label: "Book an appointment" },
];

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 sm:pt-36">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Contact", href: "/contact/" }]} />
          <h1 className="t-h1 mt-6 max-w-[16ch]">Contact Cavity Avengers Dental Clinic</h1>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {ways.map((w) => {
              const external = w.href.startsWith("http");
              const inner = (
                <>
                  <w.icon aria-hidden="true" className="size-6" />
                  <span className="mt-8 block font-display text-2xl font-semibold tracking-[-0.02em]">{w.title}</span>
                  <span className="mt-1 block text-charcoal-soft">{w.body}</span>
                  <span className="mt-6 inline-block font-semibold underline decoration-2 underline-offset-4 decoration-cyan-deep group-hover:decoration-charcoal">{w.label}</span>
                </>
              );
              const cls = "group block h-full rounded-[var(--radius-panel)] bg-white p-8 transition-colors hover:bg-pale-cyan";
              return (
                <li key={w.title}>
                  {w.href.startsWith("/") ? (
                    <Link href={w.href} className={cls}>{inner}</Link>
                  ) : (
                    <a href={w.href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <LocationSection />
    </>
  );
}

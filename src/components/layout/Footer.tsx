import Link from "next/link";
import { MapPin, Phone, MessageCircle, Mail } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { business, fullAddress, links } from "@/config/business";
import { footerNav } from "@/config/navigation";
import { contentUpdated } from "@/config/site";

export function Footer({ treatments }: { treatments: { name: string; slug: string }[] }) {
  const year = contentUpdated.slice(0, 4);
  return (
    <footer className="on-dark bg-charcoal text-ivory">
      <div className="container-x grid gap-12 pb-10 pt-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-ivory/75">
            A neighbourhood dental clinic at Pipal Chowk, Mohan Garden, Uttam Nagar, in West Delhi.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={links.directions} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-3 text-[0.95rem] font-semibold text-charcoal hover:bg-white">
              <MapPin aria-hidden="true" className="size-4" /> Get directions
            </a>
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-[0.95rem] font-semibold shadow-[inset_0_0_0_2px_var(--color-ivory)] hover:bg-ivory hover:text-charcoal">
              <MessageCircle aria-hidden="true" className="size-4" /> WhatsApp
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="font-display text-lg font-semibold">Explore</h2>
          <ul className="mt-4 grid gap-2">
            {footerNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-ivory/75 hover:text-yellow">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          {treatments.length > 0 && (
            <div className="mb-10">
              <h2 className="font-display text-lg font-semibold">Popular treatments</h2>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {treatments.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/treatments/${t.slug}/`} className="text-ivory/75 hover:text-yellow">{t.name}</Link>
                  </li>
                ))}
              </ul>
              <Link href="/treatments/" className="mt-3 inline-block font-semibold text-ivory underline decoration-ivory/30 underline-offset-4 hover:decoration-yellow">All treatments</Link>
            </div>
          )}
          <h2 className="font-display text-lg font-semibold">Visit or call</h2>
          <address className="mt-4 grid gap-4 not-italic text-ivory/75">
            <p className="flex gap-3"><MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-cyan" />{fullAddress}</p>
            <a href={links.tel} className="flex items-center gap-3 hover:text-yellow"><Phone aria-hidden="true" className="size-4 text-cyan" />{business.phone.display}</a>
            {links.email && business.email && (
              <a href={links.email} className="flex items-center gap-3 hover:text-yellow"><Mail aria-hidden="true" className="size-4 text-cyan" />{business.email}</a>
            )}
          </address>
          {business.social.length > 0 && (
            <ul className="mt-6 flex gap-4">
              {business.social.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-ivory/75 underline-offset-4 hover:text-yellow hover:underline">{s.label}</a></li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="container-x flex flex-col gap-3 border-t border-ivory/15 py-6 t-small text-ivory/60 sm:flex-row sm:justify-between">
        <p>© {year} {business.name}. All rights reserved.</p>
        <p className="max-w-xl sm:text-right">
          Information on this website is general and not a substitute for an in-person dental examination. Photographs are
          representative stock images, not of the clinic, unless stated.
        </p>
      </div>
    </footer>
  );
}

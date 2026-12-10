import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarClock, Check, IndianRupee, MessageCircle, Phone, Tag } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { TreatmentArt } from "@/components/illustrations/TreatmentArt";
import { TreatmentCard } from "@/components/treatments/TreatmentCard";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { DraftBanner } from "@/components/ui/DraftBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { RevealFrame } from "@/components/ui/Reveal";
import { categories, getTreatment, isVisible, treatments } from "@/config/treatments";
import { business, links } from "@/config/business";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, treatmentSchema } from "@/lib/seo/schema";

type Props = { params: Promise<{ slug: string }> };

/** All slugs are generated; drafts render notFound() unless preview mode is on. */
export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t || !isVisible(t)) return { title: "Page not found", robots: { index: false } };
  return buildMetadata({
    title: t.localTitle,
    description: t.metaDescription,
    path: `/treatments/${t.slug}/`,
    noindex: t.status !== "published",
  });
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t || !isVisible(t)) notFound();

  const related = t.related.map(getTreatment).filter((r): r is NonNullable<typeof r> => !!r && isVisible(r));
  const published = t.status === "published";

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Treatments", href: "/treatments/" },
          { label: t.name, href: `/treatments/${t.slug}/` },
        ]}
        title={t.name}
        lead={t.intro}
        visual={
          <RevealFrame>
            <div className="shield relative aspect-[4/4.2] bg-pale-cyan">
              {t.image ? (
                <Image
                  src={t.image.src}
                  alt={t.image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                  style={t.image.position ? { objectPosition: t.image.position } : undefined}
                />
              ) : (
                <TreatmentArt variant={t.art} className="size-full" />
              )}
            </div>
          </RevealFrame>
        }
      >
        {!published && <div className="mb-6"><DraftBanner /></div>}
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/book-appointment/?treatment=${t.slug}`}>Enquire about {t.name.toLowerCase()}</ButtonLink>
          <ButtonLink href={links.whatsappWith(`Hello Cavity Avengers Dental Clinic, I would like to enquire about ${t.name}.`)} variant="outline" icon={<MessageCircle aria-hidden="true" className="size-4" />}>
            Ask on WhatsApp
          </ButtonLink>
        </div>
      </PageHero>

      <section className="container-x grid gap-14 pb-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h2 className="t-h2">When it’s usually considered</h2>
          <ul className="mt-8 grid gap-4">
            {t.whenConsidered.map((w) => (
              <li key={w} className="flex gap-4">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-yellow"><Check aria-hidden="true" className="size-4" /></span>
                <span>{w}</span>
              </li>
            ))}
          </ul>

          <h2 className="t-h2 mt-20">What to expect</h2>
          <p className="mt-4 text-charcoal-soft measure">A typical sequence. Your dentist will explain the plan for your own case.</p>
          <ol className="mt-10 grid gap-0">
            {t.process.map((s, i) => (
              <li key={s.title} className="relative grid grid-cols-[3rem_1fr] gap-5 pb-10 last:pb-0">
                {i < t.process.length - 1 && <span aria-hidden="true" className="absolute left-6 top-12 bottom-0 w-px bg-ivory-line" />}
                <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-charcoal font-display text-lg font-bold text-ivory">{i + 1}</span>
                <div className="pt-2">
                  <h3 className="t-h3">{s.title}</h3>
                  <p className="mt-2 text-charcoal-soft measure">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-28 grid gap-6">
            <div className="rounded-[var(--radius-panel)] bg-charcoal p-8 text-ivory on-dark">
              <h2 className="t-h3">At a glance</h2>
              <dl className="mt-6 grid gap-5">
                <div className="flex gap-4">
                  <dt><Tag aria-hidden="true" className="mt-0.5 size-5 text-cyan" /><span className="sr-only">Category</span></dt>
                  <dd>
                    <Link href={`/treatments/#${t.category}`} className="underline decoration-ivory/30 underline-offset-4 hover:decoration-yellow">
                      {categories.find((c) => c.id === t.category)?.name}
                    </Link>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt><CalendarClock aria-hidden="true" className="mt-0.5 size-5 text-cyan" /><span className="sr-only">Typical visits</span></dt>
                  <dd>{t.visits}</dd>
                </div>
                <div className="flex gap-4">
                  <dt><IndianRupee aria-hidden="true" className="mt-0.5 size-5 text-cyan" /><span className="sr-only">Cost</span></dt>
                  <dd>
                    <p>The cost depends on your case. It usually varies with:</p>
                    <ul className="mt-2 grid gap-1.5 text-ivory/80">
                      {t.costFactors.map((c) => <li key={c} className="flex gap-2"><span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-yellow" />{c}</li>)}
                    </ul>
                    <p className="mt-3 text-ivory/80">The dentist will give you a clear estimate after examining you.</p>
                  </dd>
                </div>
              </dl>
              <a href={links.tel} className="mt-7 inline-flex items-center gap-2 rounded-full bg-yellow px-5 py-3 font-semibold text-charcoal hover:bg-yellow-deep">
                <Phone aria-hidden="true" className="size-4" /> Ask the clinic: {business.phone.display}
              </a>
            </div>
            <div className="rounded-[var(--radius-panel)] bg-white p-8">
              <h2 className="t-h3">Aftercare basics</h2>
              <ul className="mt-5 grid gap-3 text-charcoal-soft">
                {t.aftercare.map((a) => <li key={a} className="border-l-2 border-cyan pl-4">{a}</li>)}
              </ul>
            </div>
            <div className="rounded-[var(--radius-panel)] bg-pale-cyan p-8">
              <p className="t-small text-charcoal-soft">
                This page is general information, not a diagnosis. Results and suitability differ from person to person
                and can only be assessed in an examination. Please confirm availability of this treatment with the clinic
                when you enquire. Photographs are representative.
              </p>
            </div>
          </div>
        </aside>
      </section>

      <section aria-labelledby="faq-title" className="container-x grid gap-10 pb-24 lg:grid-cols-12">
        <h2 id="faq-title" className="t-h2 lg:col-span-4">Common questions</h2>
        <div className="lg:col-span-8"><Accordion items={t.faqs} /></div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="container-x pb-24">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 id="related-title" className="t-h2">Related treatments</h2>
            <Link href="/treatments/" className="prose-link font-semibold">All treatments</Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {related.map((r) => <li key={r.slug}><TreatmentCard t={r} /></li>)}
          </ul>
        </section>
      )}

      <FinalCta title={`Questions about ${t.name.toLowerCase()}?`} text="Send an enquiry and the clinic will get back to you to talk it through and arrange a visit." />

      {published && <JsonLd data={[treatmentSchema(t), faqSchema(t.faqs)]} />}
    </>
  );
}

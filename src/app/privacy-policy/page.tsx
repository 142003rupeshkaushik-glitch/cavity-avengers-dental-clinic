import { PageHero } from "@/components/sections/PageHero";
import { business, fullAddress, links } from "@/config/business";
import { contentUpdated } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Cavity Avengers Dental Clinic collects, uses and protects the information you share through this website.",
  path: "/privacy-policy/",
});

const sections: { h: string; body: string[] }[] = [
  {
    h: "What we collect",
    body: [
      "When you send an appointment enquiry we collect your name, mobile number, optional email address, the treatment you are asking about, your preferred date and time, any message you choose to add, and your consent to be contacted.",
      "Please don’t share detailed medical history through the website form. Your dentist will discuss that with you in person.",
      "Our server keeps basic technical logs (such as IP address and time of request) for security and to prevent spam.",
    ],
  },
  {
    h: "How we use it",
    body: [
      "Only to respond to your enquiry and arrange an appointment. We do not sell your information or use it for advertising.",
    ],
  },
  {
    h: "Where it is stored",
    body: [
      "Enquiries are stored in a secured database (Supabase) that is not publicly readable, and a copy may be sent to the clinic by email. Only people at the clinic who handle appointments can access them.",
    ],
  },
  {
    h: "How long we keep it",
    body: [
      "Enquiries are kept only as long as needed to arrange and follow up your appointment, after which they are deleted, unless the law requires otherwise.",
    ],
  },
  {
    h: "Third-party services",
    body: [
      "This site embeds Google Maps to show our location and links to WhatsApp and Google reviews. When you use those, the provider’s own privacy policy applies.",
    ],
  },
  {
    h: "Your choices",
    body: [
      "You can ask us to show, correct or delete the information you sent, or withdraw your consent to be contacted, by calling the clinic. This policy is written with India’s Digital Personal Data Protection Act, 2023 in mind.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Privacy policy", href: "/privacy-policy/" }]}
        title="Privacy policy"
        lead={`How ${business.name} handles the information you share through this website. Last updated ${new Date(contentUpdated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}.`}
      />
      <article className="container-x grid gap-12 pb-24">
        {sections.map((s) => (
          <section key={s.h} className="grid gap-4 border-t border-ivory-line pt-8 lg:grid-cols-12">
            <h2 className="t-h3 lg:col-span-4">{s.h}</h2>
            <div className="grid gap-4 text-charcoal-soft measure lg:col-span-8">
              {s.body.map((p) => <p key={p}>{p}</p>)}
            </div>
          </section>
        ))}
        <section className="grid gap-4 border-t border-ivory-line pt-8 lg:grid-cols-12">
          <h2 className="t-h3 lg:col-span-4">Contact</h2>
          <div className="text-charcoal-soft lg:col-span-8">
            <p>{business.name}, {fullAddress}</p>
            <p className="mt-2">Phone: <a className="prose-link" href={links.tel}>{business.phone.display}</a></p>
          </div>
        </section>
      </article>
    </>
  );
}

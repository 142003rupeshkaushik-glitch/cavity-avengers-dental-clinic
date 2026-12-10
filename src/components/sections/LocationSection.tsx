import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { business, fullAddress, links } from "@/config/business";

function Hours() {
  if (!business.openingHours?.length) {
    return <p>Please call before visiting to confirm today’s timings.</p>;
  }
  return (
    <ul className="grid gap-1">
      {business.openingHours.map((h) => (
        <li key={h.days.join()}>
          {h.days.join(", ")}: {h.opens}–{h.closes}
        </li>
      ))}
    </ul>
  );
}

export function LocationSection({ headingLevel = "h2" }: { headingLevel?: "h2" | "h1" }) {
  const H = headingLevel;
  return (
    <section aria-labelledby="location-title" className="section-y">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <H id="location-title" className="t-h2">Find us at Pipal Chowk</H>
          <p className="t-lead mt-5 text-charcoal-soft">
            In Block F, Mohan Garden, near Sanjeevani Public School, Uttam Nagar.
          </p>
          <dl className="mt-10 grid gap-7">
            <div className="flex gap-4">
              <dt className="grid size-11 shrink-0 place-items-center rounded-full bg-white"><MapPin aria-hidden="true" className="size-5" /><span className="sr-only">Address</span></dt>
              <dd><address className="not-italic">{fullAddress}</address></dd>
            </div>
            <div className="flex gap-4">
              <dt className="grid size-11 shrink-0 place-items-center rounded-full bg-white"><Phone aria-hidden="true" className="size-5" /><span className="sr-only">Phone</span></dt>
              <dd className="self-center"><a href={links.tel} className="prose-link font-semibold">{business.phone.display}</a></dd>
            </div>
            <div className="flex gap-4">
              <dt className="grid size-11 shrink-0 place-items-center rounded-full bg-white"><Clock aria-hidden="true" className="size-5" /><span className="sr-only">Opening hours</span></dt>
              <dd className="self-center"><Hours /></dd>
            </div>
          </dl>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={links.directions} variant="dark" icon={<Navigation aria-hidden="true" className="size-4" />}>Get directions</ButtonLink>
            <ButtonLink href={links.tel} variant="outline" icon={<Phone aria-hidden="true" className="size-4" />}>Call the clinic</ButtonLink>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="shield relative aspect-[4/4.4] bg-pale-cyan sm:aspect-[4/3.4]">
            <iframe
              title={`Map showing ${business.name}, Mohan Garden, Uttam Nagar`}
              src={links.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
              allowFullScreen
            />
          </div>
          <p className="t-small mt-3 text-muted">
            Map data from Google. <a href={links.maps} target="_blank" rel="noopener noreferrer" className="prose-link">Open in Google Maps</a>
          </p>
        </div>
      </div>
    </section>
  );
}

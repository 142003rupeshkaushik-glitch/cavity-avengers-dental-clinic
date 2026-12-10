import { MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { EnquirySteps } from "@/components/sections/EnquirySteps";
import { business, fullAddress, links } from "@/config/business";
import { bookingEnabled } from "@/config/site";
import { treatmentOptions } from "@/lib/appointment-options";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Book a Dental Appointment in Uttam Nagar",
  description:
    "Send an appointment enquiry to Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar. Choose a preferred date and time; the clinic will call to confirm.",
  path: "/book-appointment/",
});

export default function BookAppointmentPage() {
  return (
    <>
      <section className="pb-20 pt-32 sm:pt-36">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Breadcrumbs items={[{ label: "Book an appointment", href: "/book-appointment/" }]} />
            <h1 className="t-h1 mt-6">Book an appointment</h1>
            <p className="t-lead mt-5 text-charcoal-soft">
              Tell us when suits you. The clinic will call you back to confirm a time. Your appointment is booked once they do.
            </p>
            <div className="mt-10 grid gap-3 rounded-[var(--radius-panel)] bg-pale-cyan p-7">
              <p className="font-semibold">Prefer to talk?</p>
              <a href={links.tel} className="inline-flex items-center gap-3 font-semibold hover:underline"><Phone aria-hidden="true" className="size-4" />{business.phone.display}</a>
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 font-semibold hover:underline"><MessageCircle aria-hidden="true" className="size-4" />Message on WhatsApp</a>
              <p className="mt-2 t-small text-charcoal-soft">{fullAddress}</p>
            </div>
            <p className="mt-6 t-small text-muted">
              For severe pain, heavy bleeding or facial swelling that is spreading, call the clinic directly rather than
              using this form, or go to the nearest hospital emergency department.
            </p>
          </div>
          <div className="lg:col-span-7">
            <AppointmentForm options={treatmentOptions()} enabled={bookingEnabled} />
          </div>
        </div>
      </section>
      <section aria-labelledby="next-title" className="container-x pb-24">
        <h2 id="next-title" className="t-h2 mb-10">What happens next</h2>
        <EnquirySteps tone="white" />
      </section>
    </>
  );
}

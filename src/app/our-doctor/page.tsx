import { Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { DoctorProfile } from "@/components/sections/DoctorProfile";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { DraftBanner } from "@/components/ui/DraftBanner";
import { business, links } from "@/config/business";
import { showDrafts } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";

const doctor = business.doctor;

export const metadata = buildMetadata({
  title: doctor ? `${doctor.name}, Dentist in Uttam Nagar` : "Our Dentist",
  description: doctor
    ? `${doctor.name}, ${doctor.qualifications}, dentist at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar.`
    : "Meet the dentist at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar. Full profile coming soon.",
  path: "/our-doctor/",
  // Thin page until the clinic supplies verified details.
  noindex: !doctor,
});

export default function OurDoctorPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Our doctor", href: "/our-doctor/" }]}
        title={doctor ? "Meet your dentist" : "Our dentist"}
        lead={
          doctor
            ? undefined
            : "We’re preparing a full profile of the dentist, with qualifications and registration details confirmed by the clinic. Until then, the team is happy to answer questions by phone."
        }
      >
        {!doctor && (
          <div className="grid gap-6">
            {showDrafts && <DraftBanner>Needed from the clinic: full name, qualifications, Dental Council registration number, years of experience, areas of interest, a short biography and a photograph.</DraftBanner>}
            <div>
              <ButtonLink href={links.tel} variant="dark" icon={<Phone aria-hidden="true" className="size-4" />}>Call {business.phone.display}</ButtonLink>
            </div>
          </div>
        )}
      </PageHero>
      {doctor && (
        <section className="container-x pb-24"><DoctorProfile doctor={doctor} headingLevel="h2" /></section>
      )}
      <FinalCta />
    </>
  );
}

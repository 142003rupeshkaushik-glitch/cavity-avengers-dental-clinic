import Image from "next/image";
import type { Doctor } from "@/config/business";
import { LogoMark } from "@/components/brand/Logo";

/** Renders only confirmed doctor details from config. */
export function DoctorProfile({ doctor, headingLevel = "h2" }: { doctor: Doctor; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="shield relative aspect-[4/5] bg-pale-cyan">
          {doctor.photo ? (
            <Image src={doctor.photo} alt={`${doctor.name}, dentist at Cavity Avengers Dental Clinic`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          ) : (
            <div className="grid size-full place-items-center"><LogoMark className="h-40 w-auto opacity-30" /></div>
          )}
        </div>
      </div>
      <div className="lg:col-span-7">
        <H className="t-h2">{doctor.name}</H>
        <p className="t-lead mt-3 text-charcoal-soft">{doctor.qualifications}</p>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[var(--radius-chip)] bg-white p-5">
            <dt className="t-small text-muted">Experience</dt>
            <dd className="mt-1 font-semibold">{doctor.experience}</dd>
          </div>
          <div className="rounded-[var(--radius-chip)] bg-white p-5">
            <dt className="t-small text-muted">Registration</dt>
            <dd className="mt-1 font-semibold">{doctor.registration}</dd>
          </div>
        </dl>
        {doctor.specialisations.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {doctor.specialisations.map((s) => (
              <li key={s} className="rounded-full bg-pale-cyan px-4 py-1.5 t-small font-medium">{s}</li>
            ))}
          </ul>
        )}
        <div className="mt-8 grid gap-4 text-charcoal-soft measure">
          {doctor.bio.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
    </div>
  );
}

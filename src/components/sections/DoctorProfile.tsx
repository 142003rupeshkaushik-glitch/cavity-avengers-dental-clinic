import Image from "next/image";
import { Award, BadgeCheck } from "lucide-react";
import type { Doctor } from "@/config/business";
import { LogoMark } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Renders only doctor details supplied for the clinic (src/config/business.ts).
 * `compact` shows the summary used on the homepage, with a link to the full profile.
 */
export function DoctorProfile({
  doctor,
  headingLevel = "h2",
  compact = false,
}: {
  doctor: Doctor;
  headingLevel?: "h2" | "h3";
  compact?: boolean;
}) {
  const H = headingLevel;
  const facts = [
    doctor.experience && { label: "Experience", value: doctor.experience },
    doctor.registration && { label: "Registration", value: doctor.registration },
  ].filter(Boolean) as { label: string; value: string }[];
  const bio = compact ? doctor.bio.slice(0, 1) : doctor.bio;

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="relative mx-auto max-w-[26rem]">
          <div aria-hidden="true" className="absolute -right-3 top-6 h-[88%] w-[88%] rounded-[2.5rem] bg-cyan" />
          <div className="shield relative aspect-[4/5] bg-pale-cyan shadow-[0_30px_60px_-30px_rgba(37,43,45,0.55)]">
            {doctor.photo ? (
              <Image
                src={doctor.photo}
                alt={`${doctor.name}, dentist at Cavity Avengers Dental Clinic`}
                fill
                sizes="(min-width: 1024px) 26rem, 90vw"
                className="object-cover"
                style={{ objectPosition: "center 30%" }}
              />
            ) : (
              <div className="grid size-full place-items-center"><LogoMark className="h-40 w-auto opacity-30" /></div>
            )}
          </div>
          {doctor.role && (
            <p className="absolute -bottom-5 left-4 right-10 rounded-[var(--radius-chip)] bg-charcoal px-5 py-3 t-small font-semibold text-white shadow-lg">
              {doctor.role}
            </p>
          )}
        </div>
      </div>

      <div className="lg:col-span-7">
        {compact && <p className="t-small font-semibold uppercase tracking-[0.14em] text-cyan-ink">Meet your dentist</p>}
        <H className={`t-h2 ${compact ? "mt-3" : ""}`}>{doctor.name}</H>
        <p className="t-lead mt-3 text-charcoal-soft">{doctor.qualifications}</p>

        {facts.length > 0 && (
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label} className="rounded-[var(--radius-chip)] bg-white p-5">
                <dt className="t-small text-muted">{f.label}</dt>
                <dd className="mt-1 font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {doctor.specialisations.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {doctor.specialisations.map((s) => (
              <li key={s} className="rounded-full bg-pale-cyan px-4 py-1.5 t-small font-medium">{s}</li>
            ))}
          </ul>
        )}

        <div className="mt-8 grid gap-4 text-charcoal-soft measure">
          {bio.map((p) => <p key={p}>{p}</p>)}
        </div>

        {!compact && doctor.memberships && doctor.memberships.length > 0 && (
          <div className="mt-10">
            <h3 className="t-h3">Professional memberships</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {doctor.memberships.map((m) => (
                <li key={m} className="flex items-start gap-3 rounded-[var(--radius-chip)] bg-white p-4">
                  <BadgeCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-cyan-ink" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {!compact && doctor.achievements && doctor.achievements.length > 0 && (
          <div className="mt-10">
            <h3 className="t-h3">Achievements and academic work</h3>
            <ul className="mt-4 grid gap-3">
              {doctor.achievements.map((a) => (
                <li key={a} className="flex items-start gap-3">
                  <Award aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-cyan-ink" />
                  <span className="text-charcoal-soft">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {compact && (
          <div className="mt-8">
            <ButtonLink href="/our-doctor/" variant="outline">Read {doctor.name}’s profile</ButtonLink>
          </div>
        )}
      </div>
    </div>
  );
}

import { SHIELD, SPARK, TOOTH } from "./paths";

type Props = { tone?: "dark" | "light"; className?: string; withWordmark?: boolean };

export function LogoMark({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const shield = tone === "dark" ? "var(--color-charcoal)" : "var(--color-ivory)";
  const tooth = tone === "dark" ? "var(--color-ivory)" : "var(--color-charcoal)";
  return (
    <svg viewBox="0 0 100 112" className={className} aria-hidden="true" focusable="false">
      <path d={SHIELD} fill={shield} />
      <path d={TOOTH} fill={tooth} />
      <path d="M8 60c18 6 66 6 84 0v-6c-18 6-66 6-84 0Z" fill="var(--color-cyan)" opacity="0.9" />
      <path d={SPARK} fill="var(--color-yellow)" stroke={shield} strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "", withWordmark = true }: Props) {
  const text = tone === "dark" ? "text-charcoal" : "text-ivory";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} className="h-10 w-auto shrink-0" />
      {withWordmark && (
        <span className={`flex flex-col whitespace-nowrap leading-none ${text}`}>
          <span className="font-display text-[1.2rem] font-bold tracking-[-0.03em]">Cavity Avengers</span>
          <span className="mt-1 text-[0.72rem] font-medium tracking-[0.01em] opacity-75">Dental Clinic, Mohan Garden</span>
        </span>
      )}
    </span>
  );
}

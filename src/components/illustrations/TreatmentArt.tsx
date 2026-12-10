import type { ArtVariant } from "@/config/treatments";
import { SMALL_TOOTH } from "@/components/brand/paths";

const C = {
  ink: "var(--color-charcoal)",
  ivory: "var(--color-ivory)",
  white: "var(--color-white)",
  yellow: "var(--color-yellow)",
  cyan: "var(--color-cyan)",
  deep: "var(--color-cyan-deep)",
  aqua: "var(--color-aqua)",
  pale: "var(--color-pale-cyan)",
};

const BG: Record<ArtVariant, string> = {
  implant: C.pale, canal: C.aqua, clean: C.pale, whiten: C.aqua, align: C.pale,
  smile: C.aqua, crown: C.pale, kids: C.aqua, extract: C.pale,
};

function Tooth({ x, y, s = 1, fill = C.white }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <path d={SMALL_TOOTH} transform={`translate(${x} ${y}) scale(${s})`} fill={fill} stroke={C.ink} strokeWidth={3 / s} strokeLinejoin="round" />
  );
}

function Motif({ v }: { v: ArtVariant }) {
  switch (v) {
    case "implant":
      return (
        <g>
          <path d="M70 52c0-14 14-18 22-12 5 3.5 11 3.5 16 0 8-6 22-2 22 12 0 10-4 18-6 24H76c-2-6-6-14-6-24Z" fill={C.white} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
          <rect x="86" y="80" width="28" height="10" rx="3" fill={C.yellow} stroke={C.ink} strokeWidth="3" />
          <path d="M90 90h20l-3 62h-14Z" fill={C.ink} />
          {[102, 114, 126, 138].map((y) => <path key={y} d={`M86 ${y}l28 -6`} stroke={C.ivory} strokeWidth="3" strokeLinecap="round" />)}
          <path d="M40 160h120" stroke={C.deep} strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
        </g>
      );
    case "canal":
      return (
        <g>
          <Tooth x={52} y={34} s={2} />
          <path d="M88 76c-2 20-6 34-10 50M112 76c2 20 6 34 10 50" stroke={C.yellow} strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M88 76c-2 20-6 34-10 50M112 76c2 20 6 34 10 50" stroke={C.ink} strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      );
    case "clean":
      return (
        <g>
          <Tooth x={58} y={44} s={1.75} />
          <circle cx="146" cy="56" r="12" fill={C.white} stroke={C.ink} strokeWidth="3" />
          <circle cx="160" cy="88" r="7" fill={C.yellow} stroke={C.ink} strokeWidth="3" />
          <circle cx="44" cy="70" r="9" fill={C.white} stroke={C.ink} strokeWidth="3" />
          <path d="M40 150c20-12 40-12 60 0s40 12 60 0" stroke={C.deep} strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      );
    case "whiten":
      return (
        <g>
          <Tooth x={44} y={36} s={1.7} />
          {[C.white, "#FBF8D2", "#F1E9B0", "#E2D58E"].map((f, i) => (
            <rect key={i} x={140} y={44 + i * 26} width="30" height="22" rx="5" fill={f} stroke={C.ink} strokeWidth="3" />
          ))}
          <path d="M150 156l4-10 10-4-10-4-4-10-4 10-10 4 10 4Z" fill={C.yellow} stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      );
    case "align":
      return (
        <g>
          {[28, 68, 108, 148].map((x, i) => <Tooth key={x} x={x - 4} y={62 + (i % 2 ? 6 : 0)} s={0.9} />)}
          <path d="M20 92h160" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
          {[45, 85, 125, 165].map((x) => <rect key={x} x={x - 8} y={86} width="16" height="12" rx="3" fill={C.yellow} stroke={C.ink} strokeWidth="2.5" />)}
        </g>
      );
    case "smile":
      return (
        <g>
          <path d="M34 82c30 56 102 56 132 0" fill={C.white} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
          {[62, 86, 110, 134].map((x) => <path key={x} d={`M${x} ${96}v${x > 70 && x < 130 ? 26 : 18}`} stroke={C.ink} strokeWidth="3" strokeLinecap="round" />)}
          <path d="M150 40l4.5 11 11 4.5-11 4.5-4.5 11-4.5-11-11-4.5 11-4.5Z" fill={C.yellow} stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      );
    case "crown":
      return (
        <g>
          <Tooth x={52} y={50} s={2} />
          <path d="M56 70c0-18 18-24 30-17 9 5 19 5 28 0 12-7 30-1 30 17v6H56Z" fill={C.yellow} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
          <path d="M72 40l8 10M100 30v12M128 40l-8 10" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case "kids":
      return (
        <g>
          <Tooth x={36} y={46} s={1.6} />
          <Tooth x={122} y={86} s={0.95} fill={C.yellow} />
          <circle cx="66" cy="78" r="3.5" fill={C.ink} />
          <circle cx="90" cy="78" r="3.5" fill={C.ink} />
          <path d="M70 90c4 4 12 4 16 0" stroke={C.ink} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case "extract":
      return (
        <g>
          <path d={SMALL_TOOTH} transform="translate(52 70) scale(2)" fill="none" stroke={C.ink} strokeWidth="1.5" strokeDasharray="3 4" />
          <Tooth x={60} y={36} s={1.7} />
          <path d="M162 120V58M150 72l12-14 12 14" stroke={C.ink} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
  }
}

export function TreatmentArt({ variant, className = "" }: { variant: ArtVariant; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <rect width="200" height="200" fill={BG[variant]} />
      <circle cx="170" cy="182" r="46" fill={C.cyan} opacity="0.55" />
      <Motif v={variant} />
    </svg>
  );
}

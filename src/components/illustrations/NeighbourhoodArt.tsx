import { SHIELD, SPARK, TOOTH } from "@/components/brand/paths";

/** Abstract (not to scale) neighbourhood graphic: a pin at the chowk. Decorative. */
export function NeighbourhoodArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 440" className={className} aria-hidden="true" focusable="false">
      <rect width="400" height="440" fill="var(--color-pale-cyan)" />
      {/* blocks */}
      {[
        [20, 20, 120, 110], [170, 20, 90, 110], [290, 20, 90, 70],
        [20, 170, 80, 100], [290, 120, 90, 150], [20, 310, 120, 110],
        [170, 300, 210, 120],
      ].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="10" fill={i % 3 === 0 ? "var(--color-aqua)" : "var(--color-white)"} />
      ))}
      {/* roads meeting at the chowk */}
      <path d="M0 150H400M150 0V440M0 290H400M270 0V150" stroke="var(--color-ivory)" strokeWidth="22" />
      <path d="M0 150H400M150 0V440M0 290H400" stroke="var(--color-charcoal)" strokeWidth="1.5" strokeDasharray="6 8" opacity="0.35" />
      <circle cx="150" cy="150" r="34" fill="var(--color-ivory)" stroke="var(--color-charcoal)" strokeWidth="2" />
      {/* a tree for the pipal */}
      <circle cx="150" cy="150" r="16" fill="var(--color-cyan)" />
      {/* clinic pin */}
      <g transform="translate(176 168)">
        <path d="M54 0c30 0 54 24 54 54 0 40-54 92-54 92S0 94 0 54C0 24 24 0 54 0Z" fill="var(--color-yellow)" stroke="var(--color-charcoal)" strokeWidth="3" />
        <g transform="translate(29 18) scale(0.5)">
          <path d={SHIELD} fill="var(--color-charcoal)" />
          <path d={TOOTH} fill="var(--color-ivory)" />
          <path d={SPARK} fill="var(--color-yellow)" />
        </g>
      </g>
    </svg>
  );
}

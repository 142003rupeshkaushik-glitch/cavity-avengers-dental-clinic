"use client";

import { motion, useReducedMotion } from "motion/react";
import { SHIELD, SPARK, TOOTH } from "./paths";

/**
 * The homepage's single orchestrated moment: the protective crest assembles
 * once on load. Purely decorative (aria-hidden).
 */
export function HeroCrest({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  const t = (delay: number, duration = 0.8) => (reduce ? { duration: 0 } : { delay, duration, ease });

  return (
    <svg viewBox="0 0 520 560" className={className} aria-hidden="true" focusable="false">
      {/* Large cyan field */}
      <motion.rect
        x="70" y="40" width="430" height="470" rx="40"
        fill="var(--color-cyan)"
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={t(0)}
      />
      {/* Pale grid lines, like a dental chart */}
      <motion.g
        stroke="var(--color-pale-cyan)" strokeWidth="2" opacity="0.7"
        initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} transition={t(0.25)}
      >
        {[140, 210, 280, 350, 420].map((x) => <line key={x} x1={x} y1="70" x2={x} y2="480" />)}
        {[120, 200, 280, 360, 440].map((y) => <line key={y} x1="100" y1={y} x2="470" y2={y} />)}
      </motion.g>
      {/* Ivory orbit */}
      <motion.circle
        cx="285" cy="285" r="190" fill="none" stroke="var(--color-ivory)" strokeWidth="3"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={t(0.35, 1.4)}
      />
      <motion.circle
        cx="285" cy="285" r="150" fill="none" stroke="var(--color-charcoal)" strokeWidth="1.5" strokeDasharray="4 10"
        initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={t(0.6)}
      />
      {/* Shield + tooth */}
      <motion.g
        initial={{ opacity: 0, scale: 0.86 }} animate={{ opacity: 1, scale: 1 }} transition={t(0.45, 0.9)}
        style={{ transformOrigin: "285px 290px" }}
      >
        <g transform="translate(145 128) scale(2.8)">
          <path d={SHIELD} fill="var(--color-charcoal)" />
          <motion.path
            d={TOOTH} fill="var(--color-ivory)"
            initial={{ y: 6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={t(0.8)}
          />
          <path d="M8 60c18 6 66 6 84 0v-6c-18 6-66 6-84 0Z" fill="var(--color-cyan)" />
        </g>
      </motion.g>
      {/* Yellow spark — lands last */}
      <motion.g
        initial={{ opacity: 0, rotate: -90, scale: 0.4 }} animate={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={t(1.15, 0.7)} style={{ transformOrigin: "358px 192px" }}
      >
        <g transform="translate(145 128) scale(2.8)">
          <path d={SPARK} fill="var(--color-yellow)" stroke="var(--color-charcoal)" strokeWidth="1.6" strokeLinejoin="round" />
        </g>
      </motion.g>
      {/* Small accents */}
      <motion.rect
        x="20" y="380" width="120" height="120" rx="60" fill="var(--color-yellow)"
        initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={t(0.9)}
      />
      <motion.rect
        x="420" y="10" width="80" height="80" rx="18" fill="var(--color-aqua)"
        initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={t(1)}
      />
    </svg>
  );
}

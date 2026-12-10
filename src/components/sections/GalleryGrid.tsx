"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ClinicPhoto } from "@/config/gallery";

/** Editorial grid + accessible lightbox for clinic-supplied photographs. */
export function GalleryGrid({ photos, limit }: { photos: ClinicPhoto[]; limit?: number }) {
  const shown = limit ? photos.slice(0, limit) : photos;
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, close, step]);

  const current = index !== null ? shown[index] : null;

  return (
    <>
      <ul className="grid auto-rows-[14rem] grid-cols-2 gap-3 sm:auto-rows-[18rem] lg:grid-cols-4">
        {shown.map((p, i) => (
          <li key={p.src} className={i % 5 === 0 ? "col-span-2 row-span-2" : ""}>
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setIndex(i);
              }}
              className="group relative block size-full overflow-hidden rounded-[var(--radius-chip)] bg-pale-cyan"
            >
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              <span className="sr-only">Open larger view</span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="on-dark fixed inset-0 z-[60] flex flex-col bg-charcoal/95 p-4 text-ivory sm:p-8"
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <div className="flex justify-end">
              <button ref={closeRef} type="button" onClick={close} aria-label="Close" className="grid size-12 place-items-center rounded-full bg-ivory text-charcoal">
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <figure className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center">
              <div className="relative h-[70vh]">
                <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
              </div>
              <figcaption className="mt-4 text-center text-ivory/80">{current.caption}</figcaption>
            </figure>
            {shown.length > 1 && (
              <div className="flex justify-center gap-3 pb-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="grid size-12 place-items-center rounded-full bg-ivory text-charcoal"><ChevronLeft aria-hidden="true" /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className="grid size-12 place-items-center rounded-full bg-ivory text-charcoal"><ChevronRight aria-hidden="true" /></button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

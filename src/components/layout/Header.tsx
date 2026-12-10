"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { mainNav } from "@/config/navigation";
import { business, links } from "@/config/business";
import { buttonClasses } from "@/components/ui/Button";

type TreatmentLink = { name: string; slug: string };
type TreatmentGroup = { id: string; name: string; items: TreatmentLink[] };

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href) || `${pathname}/` === href;
}

export function Header({ groups }: { groups: TreatmentGroup[] }) {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLLIElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (state reset during render, per React docs).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setDropOpen(false);
  }

  // Lock scroll + Escape for mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Dropdown: close on outside click / Escape.
  useEffect(() => {
    if (!dropOpen) return;
    const onDown = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDropOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDropOpen(false);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [dropOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-300 ${
        menuOpen
          ? "bg-ivory py-2.5 shadow-[0_1px_0_var(--color-ivory-line)]" // no backdrop-filter: it would trap the fixed menu panel
          : solid
            ? "bg-ivory/95 py-2.5 shadow-[0_1px_0_var(--color-ivory-line)] backdrop-blur-md"
            : "bg-transparent py-4"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <div className="container-x flex items-center justify-between gap-6">
        <Link href="/" className="min-w-0 rounded-lg">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              if (item.href === "/treatments/") {
                return (
                  <li key={item.href} ref={dropRef} className="relative" onMouseLeave={() => setDropOpen(false)}>
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onMouseEnter={() => setDropOpen(true)}
                        className={`navlink ${active ? "navlink-active" : ""}`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={dropOpen}
                        aria-controls="treatments-menu"
                        aria-label="Show treatments"
                        onClick={() => setDropOpen((v) => !v)}
                        className="-ml-2 grid size-8 place-items-center rounded-full hover:bg-white/70"
                      >
                        <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${dropOpen ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                    <AnimatePresence>
                      {dropOpen && (
                        <motion.div
                          id="treatments-menu"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-1/2 top-full w-[min(56rem,calc(100vw-4rem))] -translate-x-1/2 pt-3"
                        >
                          <div className="rounded-[var(--radius-panel)] bg-white p-6 shadow-[0_24px_60px_-20px_rgba(37,43,45,0.35)]">
                            {groups.length > 0 ? (
                              <div className="grid grid-cols-3 gap-x-6 gap-y-5">
                                {groups.map((g) => (
                                  <div key={g.id}>
                                    <p className="px-3 pb-1 text-[0.8rem] font-semibold text-muted">{g.name}</p>
                                    <ul>
                                      {g.items.map((t) => (
                                        <li key={t.slug}>
                                          <Link href={`/treatments/${t.slug}/`} className="block rounded-xl px-3 py-2 text-[0.95rem] hover:bg-pale-cyan">
                                            {t.name}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="px-4 py-3 t-small text-muted">Our treatment list is being finalised with the clinic.</p>
                            )}
                            <Link href="/treatments/" className="mt-4 block rounded-xl bg-ivory px-4 py-3 text-[0.95rem] font-semibold hover:bg-ivory-deep">
                              All treatments
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={active ? "page" : undefined} className={`navlink ${active ? "navlink-active" : ""}`}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={links.tel} className="hidden items-center gap-2 rounded-full px-3 py-2 text-[0.95rem] font-semibold hover:bg-white/70 xl:inline-flex">
            <Phone aria-hidden="true" className="size-4" />
            {business.phone.display}
          </a>
          <span className="hidden sm:block">
            <Link href="/book-appointment/" className={buttonClasses("primary", "!px-5 !py-3")}>
              Book appointment
            </Link>
          </span>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid size-12 place-items-center rounded-full bg-charcoal text-ivory lg:hidden"
          >
            {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[4.25rem] overflow-y-auto bg-ivory lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-6">
              <ul className="flex flex-col">
                {mainNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.04 }}
                    className="border-b border-ivory-line"
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className="flex items-center justify-between py-4 font-display text-[1.9rem] font-semibold tracking-[-0.02em] aria-[current=page]:text-cyan-ink"
                    >
                      {item.label}
                    </Link>
                    {item.href === "/treatments/" && groups.length > 0 && (
                      <div className="grid gap-4 pb-5">
                        {groups.map((g) => (
                          <div key={g.id}>
                            <p className="text-[0.8rem] font-semibold text-muted">{g.name}</p>
                            <ul className="mt-1 grid grid-cols-2 gap-x-4">
                              {g.items.map((t) => (
                                <li key={t.slug}>
                                  <Link href={`/treatments/${t.slug}/`} className="block py-1.5 text-[0.95rem] text-charcoal-soft">
                                    {t.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto grid gap-3 pt-8">
                <Link href="/book-appointment/" className={buttonClasses("primary", "w-full")}>Book an appointment</Link>
                <a href={links.tel} className={buttonClasses("outline", "w-full")}>
                  <Phone aria-hidden="true" className="size-4" /> Call {business.phone.display}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

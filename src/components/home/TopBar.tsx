"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SOCIALS } from "@/lib/content";
import { MISC_SECTIONS, WATCH_APPS } from "@/lib/routes";
import ThemeToggle from "@/components/shell/ThemeToggle";
import { TOP_LINKS } from "./homeData";
import s from "./TopBar.module.css";

const SCREEN_LINKS = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Immersion", href: "/immersion" },
  { label: "More", href: "/misc" },
  ...MISC_SECTIONS.map((m) => ({ label: m.title, href: `/misc/${m.slug}` })),
  ...WATCH_APPS.map((a) => ({ label: `Watch / ${a.title}`, href: `/watch/${a.slug}` })),
];

export default function TopBar() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <div className={s.topbar}>
      <nav className={s.topLeft} aria-label="Primary">
        {TOP_LINKS.map((l) => (
          <Link key={l.label} href={l.href} className={s.pill}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className={s.topRight}>
        <a href="tel:+918383848516" className={s.pill}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
          </svg>
          +91 83838 48516
        </a>
        <a href={SOCIALS[0].href} target="_blank" rel="noreferrer" className={`${s.pill} ${s.join}`}>
          Join Movement <span aria-hidden="true">→</span>
        </a>
        <div ref={ref} className={s.menuWrap}>
          <button type="button" className={s.burger} aria-label="All screens" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
            <span />
          </button>
          {open && (
            <div className={`panel ${s.menu}`} role="menu">
              {SCREEN_LINKS.map((l) => (
                <Link key={l.href} href={l.href} role="menuitem" onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
              ))}
              {/* The reference shows no theme switch in the bar, so it lives in this menu. */}
              <ThemeToggle />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

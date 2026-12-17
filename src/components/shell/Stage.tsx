"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { screenFor, type Side } from "@/lib/routes";
import Notch from "./Notch";
import TextureLayer from "./TextureLayer";
import styles from "./Stage.module.css";

const ARROW: Record<Side, string> = { left: "←", right: "→", bottom: "↓", top: "↑" };
const KEY: Record<string, Side> = {
  ArrowLeft: "left",
  ArrowRight: "right",
  ArrowDown: "bottom",
  ArrowUp: "top",
};

// Sizes measured from the reference dashboard (docs/reference/dashboard-dark.png).
const SIDE_NOTCH = { length: 44, depth: 124 };
const BOTTOM_NOTCH_DEPTH = 48;
const QUICK_LINKS = [
  { label: "Explore Events", href: "/gallery" },
  { label: "Events", href: "/gallery" },
  { label: "Initiatives", href: "/misc/impact-brand" },
  { label: "Community", href: "/misc/circle-match" },
  { label: "Partner", href: "/misc/impact-brand" },
];

// The screen slides in from the side it was reached through.
let pendingDir: Side | null = null;

export default function Stage({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { neighbours } = screenFor(pathname);
  const dir = pendingDir;

  const go = (side: Side) => {
    const n = neighbours[side];
    if (!n) return;
    pendingDir = side;
    router.push(n.href);
  };

  useEffect(() => {
    pendingDir = null;
  }, [pathname]);

  // Alt + arrow keys move between screens (plain arrows stay with inputs/scroll).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey) return;
      const side = KEY[e.key];
      if (side && neighbours[side]) {
        e.preventDefault();
        go(side);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const sides = Object.keys(neighbours) as Side[];
  const isHome = pathname === "/";

  return (
    <div className={styles.stage}>
      <div className={styles.frame}>
        {/* The deep bezel band is the navigation: click an edge to move that way. */}
        {sides.map((side) => (
          <button
            key={`edge-${side}`}
            className={`${styles.edge} ${styles[`edge_${side}`]}`}
            onClick={() => go(side)}
            aria-label={`Go to ${neighbours[side]!.label.toLowerCase()}`}
          >
            <span className={styles.edgeLabel}>
              {side === "left" || side === "top"
                ? `${ARROW[side]} ${neighbours[side]!.label}`
                : `${neighbours[side]!.label} ${ARROW[side]}`}
            </span>
          </button>
        ))}

        <main className={styles.screen}>
          <div className={styles.grid} aria-hidden="true" />
          <div
            key={pathname}
            className={`${styles.content} ${dir ? styles[`in_${dir}`] : ""}`}
            data-notch-left={neighbours.left ? "" : undefined}
            data-notch-right={neighbours.right ? "" : undefined}
            data-notch-bottom={neighbours.bottom ? "" : undefined}
          >
            {children}
          </div>
        </main>

        {/* Notches cut into the screen: the logo on top, doors to the neighbouring screens on the sides. */}
        <Notch side="top" length={250} depth={80} slant={44}>
          <div className={styles.logoBox}>
            <Link href="/" className={styles.logo} aria-label="InteractUp home">
              INTERACT<span className={styles.logoUp}>UP</span>
              <svg className={styles.logoStar} viewBox="0 0 60 60" aria-hidden="true">
                <path d="M30 6 V54 M6 30 H54 M13 13 L47 47 M47 13 L13 47" />
              </svg>
            </Link>
            {neighbours.top && neighbours.top.href !== "/" && (
              <button className={styles.upLink} onClick={() => go("top")}>
                ↑ {neighbours.top.label}
              </button>
            )}
          </div>
        </Notch>
        {(["left", "right"] as const).map(
          (side) =>
            neighbours[side] && (
              <Notch key={side} side={side} length={SIDE_NOTCH.length} depth={SIDE_NOTCH.depth}>
                <button className={styles.door} onClick={() => go(side)}>
                  {side === "left" && <span aria-hidden="true">←</span>}
                  <span className={styles.doorLabel}>{neighbours[side]!.label}</span>
                  {side === "right" && <span aria-hidden="true">→</span>}
                </button>
              </Notch>
            ),
        )}
        {neighbours.bottom && (
          <Notch side="bottom" length={isHome ? 490 : 170} depth={BOTTOM_NOTCH_DEPTH} slant={12}>
            <div className={styles.bottomRow}>
              <button className={styles.door} onClick={() => go("bottom")}>
                <span aria-hidden="true">↓</span> {neighbours.bottom.label}
              </button>
              {isHome && (
                <nav className={styles.quick} aria-label="Quick links">
                  {QUICK_LINKS.map((l) => (
                    <Link key={l.label} href={l.href} className={styles.quickPill}>
                      {l.label}
                    </Link>
                  ))}
                </nav>
              )}
            </div>
          </Notch>
        )}
      </div>
      <TextureLayer />
    </div>
  );
}

"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { screenFor, type Side } from "@/lib/routes";
import TextureLayer from "./TextureLayer";
import styles from "./Stage.module.css";

const ARROW: Record<Side, string> = { left: "←", right: "→", bottom: "↓", top: "↑" };
const KEY: Record<string, Side> = {
  ArrowLeft: "left",
  ArrowRight: "right",
  ArrowDown: "bottom",
  ArrowUp: "top",
};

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

  return (
    <div className={styles.stage}>
      <div className={styles.bezel}>
        <span className={`${styles.corner} ${styles.tl}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.tr}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.bl}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.br}`} aria-hidden="true" />
        {/* The bezel's four edges are the navigation: click the deeper plate to move. */}
        {sides.map((side) => (
          <button
            key={side}
            className={`${styles.edge} ${styles[`edge_${side}`]}`}
            onClick={() => go(side)}
            aria-label={`Go to ${neighbours[side]!.label.toLowerCase()}`}
          >
            <span className={styles.edgeLabel}>
              {side === "left" || side === "top" ? `${ARROW[side]} ${neighbours[side]!.label}` : `${neighbours[side]!.label} ${ARROW[side]}`}
            </span>
          </button>
        ))}
        <main className={styles.screen}>
          <div className={styles.grid} aria-hidden="true" />
          <div
            key={pathname}
            className={`${styles.content} ${dir ? styles[`in_${dir}`] : ""}`}
          >
            {children}
          </div>
        </main>
      </div>
      {/* Phones: the same moves as a bottom bar (the bezel edges are too thin to tap). */}
      <nav className={styles.mobileNav} aria-label="Screens" data-tour="nav">
        {(["left", "top", "bottom", "right"] as Side[]).filter((side) => neighbours[side]).map((side) => (
          <button key={side} type="button" className={styles.mobileBtn} onClick={() => go(side)}>
            {side === "left" || side === "top" ? `${ARROW[side]} ${neighbours[side]!.label}` : `${neighbours[side]!.label} ${ARROW[side]}`}
          </button>
        ))}
      </nav>
      <TextureLayer />
    </div>
  );
}

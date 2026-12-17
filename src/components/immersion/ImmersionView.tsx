"use client";

import { useEffect, useState } from "react";
import { IMMERSION } from "@/lib/content";
import styles from "./Immersion.module.css";

export default function ImmersionView() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={styles.hero}>
      <div className={styles.reel} data-picture-slot="">Immersion reel, drop a photo or frame here</div>
      <div className={styles.fade} aria-hidden="true" />
      <div className={styles.live}>
        <span aria-hidden="true">●</span> STEP INSIDE
      </div>

      <div className={styles.bottom}>
        <div>
          <h1 className={`display-xl uppercase ${styles.title}`}>
            Immersion<span className={styles.dot}>.</span>
          </h1>
        </div>
        <button type="button" className={styles.play} onClick={() => setOpen(true)} aria-expanded={open}>
          <span className={styles.playBtn} aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4 L20 12 L6 20 Z" /></svg>
          </span>
          <span className={styles.playText}>Play the full experience</span>
        </button>
      </div>

      <div className={`${styles.panel} ${open ? styles.panelOpen : ""}`} aria-hidden={!open} role="region" aria-label="Immersion program">
        <button type="button" className={`btn btn--ghost ${styles.close}`} aria-label="Close program" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
          ×
        </button>
        <div className={`${styles.panelScroll} scroll-y`}>
          <div className={styles.head}>
            <div className="eyebrow-accent">{IMMERSION.edition}</div>
            <h2 className="display uppercase">{IMMERSION.name}</h2>
            <p className={`body ${styles.tagline}`}>{IMMERSION.tagline}</p>
          </div>

          <div className={styles.facts}>
            {IMMERSION.facts.map((f) => (
              <div key={f.l} className={`panel ${styles.fact}`}>
                <div className={styles.factV}>{f.v}</div>
                <div className={styles.factL}>{f.l}</div>
              </div>
            ))}
          </div>

          <div className={`panel ${styles.block}`}>
            <div className={`eyebrow-accent ${styles.sectionLabel}`}>THE 4-STAGE CYCLE</div>
            <ol className={styles.stepper}>
              {IMMERSION.cycle.map((s, i) => (
                <li key={s} className={styles.step}>
                  <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.stepName}>{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className={`panel ${styles.block}`}>
            <div className={`eyebrow-accent ${styles.sectionLabel}`}>12 COMPETENCIES</div>
            <div className={styles.chips}>
              {IMMERSION.competencies.map((c) => (
                <span key={c} className="chip">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { IMMERSION } from "@/lib/content";
import styles from "./Immersion.module.css";

function Dial() {
  return (
    <svg className={styles.dial} viewBox="0 0 200 200" width="130" height="130" aria-hidden="true">
      <circle cx="100" cy="100" r="96" fill="#151515" stroke="#bdbdb8" strokeWidth="5" />
      <g fill="#d4ff1f" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="700" textAnchor="middle">
        <text x="100" y="34">EVENTS</text>
        <text x="154" y="62">INITIATIVES</text>
        <text x="154" y="132">PARTNERS</text>
        <text x="100" y="172">HOME</text>
        <text x="46" y="132">COMMUNITY</text>
        <text x="46" y="62">ABOUT</text>
      </g>
      <line x1="100" y1="100" x2="100" y2="160" stroke="#ff4d12" strokeWidth="3.5" />
      <line x1="100" y1="100" x2="140" y2="64" stroke="#ff4d12" strokeWidth="3.5" />
      <circle cx="100" cy="100" r="6" fill="#ff4d12" />
    </svg>
  );
}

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
      <div className={styles.band} aria-hidden="true" />
      <Dial />

      <div className={styles.bottom}>
        <div>
          <div className={`eyebrow ${styles.eyebrow}`}>STEP INSIDE</div>
          <h1 className={`display-xl uppercase ${styles.title}`}>
            Immersion<span className="text-lime">.</span>
          </h1>
        </div>
        <button type="button" className={styles.play} onClick={() => setOpen(true)} aria-expanded={open}>
          <span className={styles.playBtn} aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="#151515"><path d="M6 4 L20 12 L6 20 Z" /></svg>
          </span>
          <span className={styles.playText}>Play the full experience</span>
        </button>
      </div>

      <div className={`${styles.panel} ${open ? styles.panelOpen : ""}`} aria-hidden={!open} role="region" aria-label="Immersion program">
        <button type="button" className={styles.close} aria-label="Close program" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
          ×
        </button>
        <div className={`${styles.panelScroll} scroll-y`}>
          <div className={styles.head}>
            <div className={`eyebrow ${styles.edition}`}>{IMMERSION.edition}</div>
            <h2 className="display uppercase">{IMMERSION.name}</h2>
            <p className={`body ${styles.tagline}`}>{IMMERSION.tagline}</p>
          </div>

          <div className={styles.facts}>
            {IMMERSION.facts.map((f) => (
              <div key={f.l} className={styles.fact}>
                <div className={styles.factV}>{f.v}</div>
                <div className={styles.factL}>{f.l}</div>
              </div>
            ))}
          </div>

          <div>
            <div className={`eyebrow ${styles.sectionLabel}`}>THE 4-STAGE CYCLE</div>
            <ol className={styles.stepper}>
              {IMMERSION.cycle.map((s, i) => (
                <li key={s} className={styles.step}>
                  <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.stepName}>{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className={`eyebrow ${styles.sectionLabel}`}>12 COMPETENCIES</div>
            <div className={styles.chips}>
              {IMMERSION.competencies.map((c) => (
                <span key={c} className={styles.chip}>{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

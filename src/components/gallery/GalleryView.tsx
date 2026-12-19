"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { GALLERY, GALLERY_FILTERS } from "@/lib/content";
import { Asterisk, Tape } from "@/components/shell/Doodles";
import styles from "./Gallery.module.css";

type Photo = (typeof GALLERY)[number];
const MAX_SLOTS = 6;

function PhotoFill({ photo, sizes }: { photo: Photo; sizes: string }) {
  if (!photo.src) return null;
  return <Image src={photo.src} alt={photo.title} fill sizes={sizes} style={{ objectFit: "cover", filter: "grayscale(1)" }} />;
}

export default function GalleryView() {
  const [filter, setFilter] = useState<(typeof GALLERY_FILTERS)[number]>("All");
  const [open, setOpen] = useState<number | null>(null); // index into `shown`

  const shown = GALLERY.filter((p) => filter === "All" || p.cat === filter).slice(0, MAX_SLOTS);
  const n = shown.length;
  const cols = n >= 5 ? 4 : Math.max(n, 1);
  const rows = n >= 5 ? 2 : 1;

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null || n === 0 ? i : (i + d + n) % n)),
    [n],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = open !== null ? shown[open] : null;

  return (
    <>
      <div className={styles.titleRow}>
        <h1 className={styles.title}>
          Gallery<span className="text-orange">.</span>
        </h1>
        <div className={styles.blurb}>
          <Asterisk />
          <span>Moments from the network. Drop your photos into the frames.</span>
        </div>
      </div>

      <div className={styles.pills} role="group" aria-label="Filter photos">
        {GALLERY_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={f === filter}
            className={`${styles.pill} ${f === filter ? styles.pillActive : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className={styles.gridWrap}>
        <div className={styles.grid} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))` }}>
          {shown.map((p, i) => (
            <button
              key={p.id}
              type="button"
              data-picture-slot=""
              className={`${styles.slot} ${n >= 5 && (i === 0 || i === 4) ? styles.wide : ""}`}
              onClick={() => setOpen(i)}
              aria-label={`Open ${p.title}`}
            >
              {p.src ? <PhotoFill photo={p} sizes="500px" /> : <span className={styles.ghost} aria-hidden="true">{String(p.id).padStart(2, "0")}</span>}
              <span className={styles.label}>
                <span className={styles.cat}>{p.cat}</span>
                <span className={styles.name}>{p.title}</span>
              </span>
            </button>
          ))}
          {n === 0 && <div className={styles.empty}>No photos yet.</div>}
        </div>
        <Tape rotate={-8} style={{ left: 380, top: -12 }} />
        <Tape rotate={38} style={{ right: -26, top: 4 }} />
      </div>

      {current && (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={current.title} onClick={() => setOpen(null)}>
          <button type="button" className={styles.nav} aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>
            ←
          </button>
          <div className={styles.frame} onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.close} aria-label="Close" onClick={() => setOpen(null)}>
              ×
            </button>
            <div className={styles.photo}>
              {current.src ? <PhotoFill photo={current} sizes="760px" /> : <span>Photo {String(current.id).padStart(2, "0")}</span>}
            </div>
            <div className={styles.caption}>
              <span className={styles.cat} style={{ color: "var(--orange)" }}>{current.cat}</span>
              <span className={styles.captionTitle}>{current.title}</span>
            </div>
          </div>
          <button type="button" className={styles.nav} aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>
            →
          </button>
        </div>
      )}
    </>
  );
}

"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GALLERY, GALLERY_FILTERS } from "@/lib/content";
import { Asterisk, Tape } from "@/components/shell/Doodles";
import FlameWrap from "@/components/canvasui/FlameWrap";
import Canvas from "@/components/canvasui/Canvas";
import FrameTexture from "./FrameTexture";
import styles from "./Gallery.module.css";

type Photo = (typeof GALLERY)[number];
const NEON_BLUE: [number, number, number] = [0, 0.72, 1];

const isReel = (p: Photo) => p.src.endsWith(".mp4");

function PhotoFill({ photo, sizes, eager, fit = "cover" }: { photo: Photo; sizes: string; eager?: boolean; fit?: "cover" | "contain" }) {
  return <Image src={photo.src} alt={photo.title} fill sizes={sizes} loading={eager ? "eager" : "lazy"} style={{ objectFit: fit, filter: "grayscale(1)" }} />;
}

function TileFace({ photo, eager }: { photo: Photo; eager?: boolean }) {
  return (
    <>
      {isReel(photo) ? <span className={styles.play} aria-hidden="true">▶</span> : <PhotoFill photo={photo} sizes="400px" eager={eager} />}
      <span className={styles.label}>
        <span className={styles.cat}>{photo.cat}</span>
        <span className={styles.name}>{photo.title}</span>
      </span>
    </>
  );
}

type Lit = { photo: Photo; el: HTMLElement; rect: DOMRect; grid: DOMRect };

const measure = (el: HTMLElement) => ({ rect: el.getBoundingClientRect(), grid: el.parentElement!.getBoundingClientRect() });

// Flames may reach past the tile, but a half-scrolled tile must not spill out of the grid.
function clipToGrid({ rect, grid }: Lit) {
  const top = rect.top < grid.top ? grid.top - rect.top : -320;
  const bottom = rect.bottom > grid.bottom ? rect.bottom - grid.bottom : -60;
  return `inset(${top}px -60px ${bottom}px -60px)`;
}

export default function GalleryView() {
  const [filter, setFilter] = useState<(typeof GALLERY_FILTERS)[number]>("All");
  const [open, setOpen] = useState<number | null>(null); // index into `shown`
  // The tile on fire, and where it and its scrolling grid sit on screen.
  const [lit, setLit] = useState<Lit | null>(null);
  const light = (photo: Photo, el: HTMLElement) => setLit({ photo, el, ...measure(el) });
  const isLit = lit !== null;
  const grid = useRef<HTMLDivElement>(null);

  // Keep the flame on its tile while the grid or the page scrolls.
  useEffect(() => {
    if (!isLit) return;
    const follow = () => setLit((l) => l && { ...l, ...measure(l.el) });
    window.addEventListener("scroll", follow, true);
    window.addEventListener("resize", follow);
    return () => {
      window.removeEventListener("scroll", follow, true);
      window.removeEventListener("resize", follow);
    };
  }, [isLit]);

  const shown = GALLERY.filter((p) => filter === "All" || p.cat === filter);
  const n = shown.length;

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
          <span>Glimpses of our masterclasses, mock presses, debate battles and offline chapters.</span>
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
        <div ref={grid} className={`${styles.grid} scroll-y`}>
          {shown.map((p, i) => (
            <button
              key={p.id}
              type="button"
              data-picture-slot=""
              className={`${styles.slot} ${lit?.photo.id === p.id ? styles.lit : ""}`}
              onClick={() => {
                setLit(null);
                setOpen(i);
              }}
              onPointerEnter={(e) => light(p, e.currentTarget)}
              onPointerLeave={() => setLit(null)}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && light(p, e.currentTarget)}
              onBlur={() => setLit(null)}
              aria-label={`Open ${p.title}`}
            >
              <TileFace photo={p} />
            </button>
          ))}
          <FrameTexture grid={grid} items={filter} />
        </div>
        <Tape rotate={-8} style={{ left: 380, top: -12 }} />
        <Tape rotate={38} style={{ right: -26, top: 4 }} />
      </div>

      {/* One flame, one WebGL context: a copy of the lit tile burning over it. It lives on <body> so the scrolling grid cannot clip it. */}
      {lit &&
        createPortal(
          <div className={styles.flame} style={{ left: lit.rect.left, top: lit.rect.top, width: lit.rect.width, height: lit.rect.height, clipPath: clipToGrid(lit) }} aria-hidden="true">
            <FlameWrap key={lit.photo.id} style={{ width: "100%", height: "100%" }} color={NEON_BLUE} radius={18}>
              <div className={`${styles.slot} ${styles.copy}`}>
                <TileFace photo={lit.photo} eager />
              </div>
            </FlameWrap>
            {/* The sheet under the grid cannot reach the burning copy, so it gets its own. */}
            <Canvas preset="canvas" layer="foreground" style={{ position: "absolute", inset: 0, borderRadius: 18, overflow: "hidden" }} />
          </div>,
          document.body,
        )}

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
              {isReel(current) ? (
                <video key={current.id} className={styles.video} src={current.src} controls autoPlay playsInline />
              ) : (
                <PhotoFill photo={current} sizes="760px" eager fit="contain" />
              )}
            </div>
            <div className={styles.caption}>
              <span className={styles.cat} style={{ color: "var(--orange)" }}>{current.cat}</span>
              <span className={styles.captionTitle}>{current.title}</span>
              <span className="body-sm">{current.desc}</span>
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

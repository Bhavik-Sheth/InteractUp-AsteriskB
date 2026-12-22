"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import WatchArt from "@/components/watch/WatchArt";
import { WATCH_APPS } from "@/lib/routes";
import s from "./IntroTour.module.css";

// A short auto-playing walkthrough ("video") shown on the first visit to Home.
// Replay it any time: window.dispatchEvent(new Event(TOUR_EVENT)).
export const TOUR_EVENT = "iu-tour";
const SEEN_KEY = "iu-tour-seen";

type Step = {
  id: string;
  target?: string; // matches a [data-tour] element to spotlight
  ms: number;
  eyebrow: string;
  title: string;
  body: string;
};

const STEPS: Step[] = [
  { id: "splash", ms: 3200, eyebrow: "WELCOME TO", title: "InteractUp", body: "India's largest youth network. A 20-second tour of how this site works." },
  { id: "edges", target: "nav", ms: 5200, eyebrow: "01 / MOVE AROUND", title: "The frame is the menu", body: "Click the frame's edges to slide to the next screen (on phones, use the bar at the bottom). Gallery is left, Immersion is right, More is below. Alt + arrow keys work too." },
  { id: "watch", target: "watch", ms: 4200, eyebrow: "02 / THE WATCH", title: "Tap the watch", body: "The dial tells real time. Tap it to open a tiny watch with four apps." },
  { id: "watchos", ms: 7200, eyebrow: "03 / WATCH CONTROLS", title: "Turn the crown", body: "Scroll or press up/down to turn the crown and pick an app. Click the crown to open it, the side button goes back, and OPEN FULL shows it full screen." },
  { id: "cards", target: "cards", ms: 4200, eyebrow: "04 / THE STORY", title: "Open the cards", body: "Each card opens to tell you more. The diamond cycles our numbers." },
  { id: "end", ms: 0, eyebrow: "YOU'RE SET", title: "No permission. No limits.", body: "Replay this tour any time from the Tour button." },
];

type Rect = { x: number; y: number; w: number; h: number };

export default function IntroTour() {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const [rect, setRect] = useState<Rect | null>(null);
  const [paused, setPaused] = useState(false);
  const step = STEPS[i];

  const start = useCallback(() => {
    setI(0);
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {}
  }, []);

  // First visit: play automatically. Later visits: only via the Tour button.
  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    const t = seen ? undefined : setTimeout(start, 700);
    window.addEventListener(TOUR_EVENT, start);
    return () => {
      clearTimeout(t);
      window.removeEventListener(TOUR_EVENT, start);
    };
  }, [start]);

  // Auto-advance like a video.
  useEffect(() => {
    if (!open || paused || !step.ms) return;
    const t = setTimeout(() => setI((n) => Math.min(n + 1, STEPS.length - 1)), step.ms);
    return () => clearTimeout(t);
  }, [open, paused, step]);

  // Measure the spotlighted element.
  useEffect(() => {
    if (!open) return;
    const measure = () => {
      const el = step.target ? document.querySelector(`[data-tour="${step.target}"]`) : null;
      const r = el?.getBoundingClientRect();
      setRect(r && r.width > 0 ? { x: r.left, y: r.top, w: r.width, h: r.height } : null);
    };
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [open, step]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight" || (e.key === "Enter" && !(e.target as Element).closest("button, a"))) setI((n) => Math.min(n + 1, STEPS.length - 1));
      else if (e.key === "ArrowLeft") setI((n) => Math.max(n - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!open) return null;

  const pad = 12;
  const hole = step.target && rect ? { left: rect.x - pad, top: rect.y - pad, width: rect.w + pad * 2, height: rect.h + pad * 2 } : null;
  const captionTop = step.id === "edges" || (hole ? hole.top + hole.height / 2 > window.innerHeight / 2 : false);
  const last = i === STEPS.length - 1;

  return createPortal(
    <div
      className={s.tour}
      role="dialog"
      aria-modal="true"
      aria-label="Site tour"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Dim layer with a spotlight hole (or full dim when nothing is targeted). */}
      <div className={`${s.spot} ${hole ? "" : s.spotNone}`} style={hole ?? undefined} aria-hidden="true" />

      {/* Story-style progress bar. */}
      <div className={s.progress} aria-hidden="true">
        {STEPS.map((st, n) => (
          <span key={st.id} className={s.seg}>
            <span
              key={`${n}-${i}`}
              className={`${s.fill} ${n < i ? s.fillDone : n === i && st.ms ? s.fillRun : ""}`}
              style={{ animationDuration: `${st.ms}ms`, animationPlayState: paused ? "paused" : "running" }}
            />
          </span>
        ))}
      </div>

      <Scene id={step.id} hole={hole} key={step.id} />

      <div className={`${s.caption} ${captionTop ? s.captionTop : ""}`} key={`c-${step.id}`}>
        <div className={`eyebrow ${s.eyebrow}`}>{step.eyebrow}</div>
        <h2 className={s.title}>{step.title}</h2>
        <p className={s.body}>{step.body}</p>
        <div className={s.controls}>
          <button type="button" className="btn btn--paper" onClick={close}>
            {last ? "Close" : "Skip"}
          </button>
          {i > 0 && (
            <button type="button" className="btn btn--paper" onClick={() => setI(i - 1)}>
              ← Back
            </button>
          )}
          {last ? (
            <button type="button" className="btn" onClick={() => setI(0)}>
              Replay ↺
            </button>
          ) : (
            <button type="button" className="btn" onClick={() => setI(i + 1)}>
              Next →
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

// The animated part of each step.
function Scene({ id, hole }: { id: string; hole: { left: number; top: number; width: number; height: number } | null }) {
  if (id === "splash" || id === "end") {
    return (
      <div className={s.splash} aria-hidden="true">
        <div className={s.word}>
          {"INTERACTUP".split("").map((c, n) => (
            <span key={n} style={{ animationDelay: `${n * 60}ms` }}>{c}</span>
          ))}
          <sup>®</sup>
        </div>
        <div className={s.lines}>
          <span>NO PERMISSION.</span>
          <span className={s.hot}>NO LIMITS.</span>
        </div>
      </div>
    );
  }
  if (id === "edges") {
    return (
      <div aria-hidden="true">
        <div className={`${s.edge} ${s.edgeL}`}><span>←</span> GALLERY</div>
        <div className={`${s.edge} ${s.edgeR}`}>IMMERSION <span>→</span></div>
        <div className={`${s.edge} ${s.edgeB}`}>MORE <span>↓</span></div>
        <div className={`${s.cursor} ${s.cursorEdge}`} />
      </div>
    );
  }
  if (id === "watchos") {
    return (
      <div className={s.watchDemo} aria-hidden="true">
        <div className={s.watchWrap}>
          <WatchArt width={300} sideButton>
            {WATCH_APPS.map((a, n) => {
              const ang = (n / WATCH_APPS.length) * 2 * Math.PI - Math.PI / 2;
              const x = 102 + Math.cos(ang) * 50;
              const y = 102 + Math.sin(ang) * 50;
              return (
                <g key={a.slug} className={s.bubble} style={{ animationDelay: `${-((4 - n) % 4) * 1.2}s` }}>
                  <circle cx={x} cy={y} r="19" />
                  <text x={x} y={y + 3}>{a.short}</text>
                </g>
              );
            })}
          </WatchArt>
          <span className={s.crownSpin}>↻</span>
          <span className={`${s.tag} ${s.tagCrown}`}>SCROLL / ↑↓ = TURN · CLICK = OPEN</span>
          <span className={`${s.tag} ${s.tagSide}`}>SIDE BUTTON = BACK</span>
        </div>
      </div>
    );
  }
  // watch / cards: an animated pointer taps the spotlighted element.
  if (!hole) return null;
  return (
    <div
      className={`${s.cursor} ${s.cursorTap}`}
      style={{ left: hole.left + hole.width / 2, top: hole.top + Math.min(hole.height / 2, 60) }}
      aria-hidden="true"
    />
  );
}

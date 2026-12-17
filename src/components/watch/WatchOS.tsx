"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ANNOUNCEMENTS } from "@/lib/content";
import { WATCH_APPS } from "@/lib/routes";
import WatchArt from "./WatchArt";
import { AnnouncementsApp, BoothApp, ProfileApp, StreakApp } from "./WatchApps";
import { useNow } from "./useNow";
import { useStreak } from "./useStreak";
import styles from "./WatchOS.module.css";

type Screen = "face" | "launcher" | (typeof WATCH_APPS)[number]["slug"];

const STAGE_W = 592;
const STAGE_H = 520;
const pad = (n: number) => String(n).padStart(2, "0");

function AppView({ slug }: { slug: string }) {
  switch (slug) {
    case "profile": return <ProfileApp />;
    case "booth": return <BoothApp />;
    case "announcements": return <AnnouncementsApp />;
    default: return <StreakApp />;
  }
}

export default function WatchOS({ onClose }: { onClose: () => void }) {
  const [screen, setScreen] = useState<Screen>("face");
  const [sel, setSel] = useState(0);
  const [scale, setScale] = useState(1);
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastWheel = useRef(0);
  const now = useNow();
  const { current } = useStreak();

  // Fit the watch in small viewports.
  useEffect(() => {
    const fit = () => setScale(Math.min(1, (innerHeight - 24) / STAGE_H, (innerWidth - 24) / STAGE_W));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  // dir: +1 / -1. Rotates the launcher selection, or scrolls an app view.
  const rotate = useCallback(
    (dir: number) => {
      if (screen === "launcher") setSel((i) => (i + dir + WATCH_APPS.length) % WATCH_APPS.length);
      else if (screen !== "face") scrollRef.current?.scrollBy({ top: dir * 70, behavior: "smooth" });
    },
    [screen],
  );
  const crownClick = () => {
    if (screen === "face") setScreen("launcher");
    else if (screen === "launcher") setScreen(WATCH_APPS[sel].slug);
    else rotate(1);
  };
  const back = useCallback(() => {
    if (screen === "face") onClose();
    else setScreen(screen === "launcher" ? "face" : "launcher");
  }, [screen, onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowDown") { e.preventDefault(); rotate(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); rotate(-1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, rotate]);

  // Mouse wheel over the watch = crown rotation (non-passive so the page never scrolls).
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const t = Date.now();
      if (t - lastWheel.current < 120) return;
      lastWheel.current = t;
      rotate(e.deltaY > 0 ? 1 : -1);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [rotate]);

  const appDef = WATCH_APPS.find((a) => a.slug === screen);
  const t = now ?? new Date();

  return createPortal(
    <div className={styles.backdrop} onClick={onClose} role="dialog" aria-modal="true" aria-label="Smartwatch">
      <div
        ref={stageRef}
        className={styles.stage}
        style={{ transform: `scale(${scale})` }}
        onClick={(e) => e.stopPropagation()}
      >
        <WatchArt width={STAGE_W} sideButton />
        <button className={styles.crown} aria-label="Crown: select, or rotate with wheel and arrow keys" onClick={crownClick} />
        <button className={styles.side} aria-label="Side button: back" onClick={back} />
        <div className={styles.face}>
          <div className={styles.screen} key={screen}>
            {screen === "face" && (
              <button className={styles.clock} onClick={() => setScreen("launcher")} aria-label="Open apps">
                <div>
                  <span className={styles.time}>{pad(t.getHours())}:{pad(t.getMinutes())}</span>
                  <span className={styles.secs}> {pad(t.getSeconds())}</span>
                </div>
                <div className={styles.date}>
                  {t.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}
                </div>
                <div className={styles.comps}>
                  <span className={styles.comp}>STREAK<b>{current}</b></span>
                  <span className={styles.comp}>NEWS<b>{ANNOUNCEMENTS.length}</b></span>
                </div>
                <span className={styles.hint}>CLICK OR CROWN</span>
              </button>
            )}
            {screen === "launcher" && (
              <div className={styles.launcher}>
                {WATCH_APPS.map((a, i) => {
                  const ang = (i / WATCH_APPS.length) * 2 * Math.PI - Math.PI / 2;
                  return (
                    <button
                      key={a.slug}
                      className={styles.bubble}
                      data-active={i === sel}
                      style={{ left: 224.5 + Math.cos(ang) * 140, top: 224.5 + Math.sin(ang) * 140 }}
                      onClick={() => { setSel(i); setScreen(a.slug); }}
                      onMouseEnter={() => setSel(i)}
                      aria-label={`Open ${a.title}`}
                    >
                      {a.short}
                    </button>
                  );
                })}
                <div className={styles.centerLabel}>{WATCH_APPS[sel].title}</div>
              </div>
            )}
            {appDef && (
              <div className={styles.appWrap}>
                <div className={styles.appBar}>
                  <span>{appDef.short}</span>
                  <Link href={`/watch/${appDef.slug}`} onClick={onClose}>OPEN FULL ↗</Link>
                </div>
                <div className={styles.scroll} ref={scrollRef}>
                  <AppView slug={appDef.slug} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

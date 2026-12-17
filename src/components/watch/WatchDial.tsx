"use client";

import { useState } from "react";
import { WATCH_APPS } from "@/lib/routes";
import WatchArt from "./WatchArt";
import WatchOS from "./WatchOS";
import { useNow } from "./useNow";
import styles from "./WatchDial.module.css";

// Home-screen watch. Default: fixed 232x204. `fluid`: fills its parent (keeps aspect ratio).
// Live hands; click opens the WatchOS overlay.
export default function WatchDial({ fluid = false }: { fluid?: boolean }) {
  const [open, setOpen] = useState(false);
  const now = useNow() ?? new Date(2026, 0, 1, 10, 10, 30); // placeholder time before mount
  const s = now.getSeconds();
  const m = now.getMinutes() + s / 60;
  const h = (now.getHours() % 12) + m / 60;
  // 12/3/6/9 o'clock labels
  const pos = [
    { x: 102, y: 46 },
    { x: 150, y: 106 },
    { x: 102, y: 166 },
    { x: 54, y: 106 },
  ];
  return (
    <>
      <button type="button" className={`${styles.dial} ${fluid ? styles.fluid : ""}`} aria-label="Open watch" onClick={() => setOpen(true)}>
        <WatchArt>
          {WATCH_APPS.map((a, i) => (
            <text key={a.slug} className={styles.label} x={pos[i].x} y={pos[i].y}>
              {a.short}
            </text>
          ))}
          <g stroke="#ff4d12" strokeLinecap="round">
            <line x1="102" y1="102" x2="102" y2="66" strokeWidth="4" transform={`rotate(${h * 30} 102 102)`} />
            <line x1="102" y1="102" x2="102" y2="46" strokeWidth="3.5" transform={`rotate(${m * 6} 102 102)`} />
            <line x1="102" y1="112" x2="102" y2="40" strokeWidth="1.5" transform={`rotate(${s * 6} 102 102)`} />
          </g>
          <circle cx="102" cy="102" r="6" fill="#ff4d12" />
        </WatchArt>
      </button>
      {open && <WatchOS onClose={() => setOpen(false)} />}
    </>
  );
}

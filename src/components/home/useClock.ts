"use client";

import { useEffect, useState } from "react";

// Returns null until mounted, then { t0, now } in ms, ticking every second (client-only, avoids hydration mismatch).
export function useClock() {
  const [c, setC] = useState<{ t0: number; now: number } | null>(null);
  useEffect(() => {
    const t0 = Date.now();
    const first = setTimeout(() => setC({ t0, now: t0 }), 0);
    const id = setInterval(() => setC({ t0, now: Date.now() }), 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return c;
}

export function fmtHMS(ms: number, withHours = true) {
  const t = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return withHours ? `${h}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s` : `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

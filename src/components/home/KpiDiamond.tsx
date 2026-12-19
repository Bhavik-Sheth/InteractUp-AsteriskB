"use client";

import { useEffect, useState } from "react";
import { KPIS } from "@/lib/content";
import { Asterisk, Crown } from "@/components/shell/Doodles";
import s from "./Home.module.css";

export default function KpiDiamond() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % KPIS.length), 4000);
    return () => clearInterval(t);
  }, [paused]);

  const kpi = KPIS[i];
  return (
    <div className={s.kpiCol}>
      <div className={s.kpiBox}>
        <Crown size={64} style={{ position: "absolute", left: 18, top: 6 }} />
        <Asterisk size={34} color="var(--orange)" style={{ position: "absolute", right: 20, bottom: 14, strokeWidth: 7 }} />
        <button
          type="button"
          className={s.diamond}
          aria-label="Next stat"
          onClick={() => setI((n) => (n + 1) % KPIS.length)}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <span key={i} className={s.kpiText}>
            <span className={s.kpiV}>{kpi.v}</span>
            <span className={s.kpiL}>{kpi.l}</span>
          </span>
        </button>
      </div>
    </div>
  );
}

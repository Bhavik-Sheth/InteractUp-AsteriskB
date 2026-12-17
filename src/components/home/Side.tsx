"use client";

import { KPIS } from "@/lib/content";
import { KPI_LEVELS } from "./homeData";
import WatchDial from "@/components/watch/WatchDial";
import { useClock } from "./useClock";
import s from "./Side.module.css";

const R = 20;
const C = 2 * Math.PI * R;
// display order: events, colleges, minds
const ORDER = [2, 0, 1];
// MOCK growth badges, one per ring in display order
const BADGES = ["+79%", "+79%", "+79%"];

export function Kpi() {
  return (
    <div className={s.kpiWrap}>
      <div className={s.diamond} />
      <div className={s.kpiBody}>
        <div className={s.kpiTitle}>KPI</div>
        <div className={s.kpiSub}>IMPACT METRICS</div>
        <div className={s.rings}>
          {ORDER.map((i, n) => (
            <div key={KPIS[i].l} className={s.ring}>
              <svg viewBox="0 0 50 50" aria-hidden="true">
                <circle cx="25" cy="25" r={R} fill="none" stroke="var(--surface-3)" strokeWidth="4" />
                <circle cx="25" cy="25" r={R} fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${C * KPI_LEVELS[i]} ${C}`} transform="rotate(-90 25 25)" />
              </svg>
              <div className={s.ringTxt}>
                <b>{KPIS[i].v}</b>
                <span>{KPIS[i].l}</span>
              </div>
              <span className={s.badge}>{BADGES[n]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// The smartwatch sits in the reference's live-video card: same chrome (LIVE badge, title, time).
export function Watch() {
  const c = useClock();
  const time = c ? new Date(c.now).toLocaleTimeString("en-GB", { hour12: false }) : "--:--:--";
  return (
    <section className={s.card}>
      <div className={s.badges}>
        <span className={s.live}>LIVE</span>
        <span className={s.watchNow}>WATCH NOW</span>
      </div>
      <div className={s.dial}>
        <WatchDial fluid />
      </div>
      <div className={s.cardFoot}>
        <b>Smartwatch</b>
        <span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          {time}
        </span>
      </div>
    </section>
  );
}

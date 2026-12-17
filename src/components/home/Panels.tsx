"use client";

import Link from "next/link";
import { COMPS, PROMS, TRACKS } from "./homeData";
import { fmtHMS, useClock } from "./useClock";
import s from "./Panels.module.css";

const svg = { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

function BarsIcon() {
  return (
    <svg {...svg}>
      <path d="M3 13V8M8 13V3M13 13V6" />
    </svg>
  );
}
function PeopleIcon() {
  return (
    <svg {...svg}>
      <circle cx="6" cy="5.5" r="2.3" />
      <path d="M1.8 13c0-2.4 1.9-4 4.2-4s4.2 1.6 4.2 4" />
      <path d="M10.5 3.5a2.2 2.2 0 0 1 0 4M12 9.3c1.4.5 2.2 1.7 2.2 3.7" />
    </svg>
  );
}
function TrendIcon() {
  return (
    <svg {...svg}>
      <path d="M2 12l4-4 3 3 5-6M10 5h4v4" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg {...svg}>
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.5V8l2.3 1.5" />
    </svg>
  );
}

export function Tracks() {
  return (
    <section className={`panel ${s.panel}`}>
      <h2 className={s.ptitle}>Everything under a roof / Proj tracks</h2>
      <div className={s.trows}>
        {TRACKS.map((t, i) => (
          <div key={t.name} className={s.trow}>
            <span className={s.trackName}>
              <b>{String(i + 1).padStart(2, "0")}</b> / {t.name}
            </span>
            <span className={s.bar}>
              <i style={{ width: `${t.pct}%` }} />
            </span>
            <span className={s.chips}>
              {t.tags.map((w) => (
                <span key={w} className="chip">
                  {w}
                </span>
              ))}
            </span>
            <span className={s.count}>
              {i === 0 ? <BarsIcon /> : <PeopleIcon />}
              {t.count}
            </span>
            <span className={s.trend}>
              <TrendIcon />
              {t.trend}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Comps() {
  const clock = useClock();
  return (
    <section className={`panel ${s.panel}`}>
      <div className={s.ptop}>
        <h2 className={s.ptitle}>Active comps</h2>
        <span className={s.badge}>
          <em className={s.dotOk} /> Active
        </span>
      </div>
      <p className={s.psub}>Ongoing Youth Competitions</p>
      <div className={s.rows}>
        {COMPS.map((c) => (
          <div key={c.name} className={`${s.row} ${s.compRow}`}>
            <div className={s.compInfo}>
              <strong>{c.name}</strong>
              <span className={s.meta}>
                <span>
                  <em className={s.dotOk} /> {c.registered} Registered
                </span>
                <span>
                  <ClockIcon />
                  <time>{clock ? fmtHMS(c.endsInMs - (clock.now - clock.t0)) : "--"}</time>
                </span>
              </span>
            </div>
            <span className={s.avatars}>
              {c.people.map((p, i) => (
                <i key={p} data-n={i}>
                  {p}
                </i>
              ))}
              <u>+3</u>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Proms() {
  return (
    <section className={`panel ${s.panel}`}>
      <h2 className={s.ptitle}>Work proms</h2>
      <p className={s.psub}>Work Promotions &amp; Opportunities</p>
      <div className={s.rows}>
        {PROMS.map((p) => (
          <div key={p.label} className={s.promLine}>
            <div className={`${s.row} ${s.promRow}`}>
              <span className={s.promName}>{p.label}</span>
              <span className={s.signal} aria-hidden="true">
                {[1, 2, 3, 4].map((n) => (
                  <i key={n} style={{ height: 3 + n * 3, background: n <= p.level ? "var(--accent)" : "var(--surface-3)" }} />
                ))}
              </span>
            </div>
            <Link href={p.href} className={s.go} aria-label={p.label}>
              →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

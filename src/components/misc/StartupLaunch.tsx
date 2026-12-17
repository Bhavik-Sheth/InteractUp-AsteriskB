import { STARTUP_LAUNCH } from "@/lib/content";
import s from "./Misc.module.css";

export default function StartupLaunch() {
  return (
    <>
      <div className={s.grid2}>
        {STARTUP_LAUNCH.pillars.map((p, i) => (
          <div key={p.t} className={`panel ${s.pad} ${s.pillar}`}>
            <div className="eyebrow-accent" style={{ marginBottom: 8 }}>{String(i + 1).padStart(2, "0")}</div>
            <h3 className={s.h3}>{p.t}</h3>
            <p className={s.p}>{p.d}</p>
          </div>
        ))}
      </div>
      <a className={`btn ${s.cta}`} href={STARTUP_LAUNCH.cta.href} target="_blank" rel="noreferrer">
        {STARTUP_LAUNCH.cta.label} →
      </a>
    </>
  );
}

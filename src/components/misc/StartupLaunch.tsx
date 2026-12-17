import { STARTUP_LAUNCH } from "@/lib/content";
import s from "./Misc.module.css";

const TONES = [s.lime, s.paper, s.inkBg, s.orangeBg];

export default function StartupLaunch() {
  return (
    <>
      <div className={s.grid2}>
        {STARTUP_LAUNCH.pillars.map((p, i) => (
          <div key={p.t} className={`${s.panel} ${s.pillar} ${TONES[i % 4]}`}>
            <div className="eyebrow">{String(i + 1).padStart(2, "0")}</div>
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

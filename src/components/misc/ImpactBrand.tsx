import { IMPACT_BRAND } from "@/lib/content";
import s from "./Misc.module.css";

export default function ImpactBrand() {
  const tracks = [...IMPACT_BRAND.liveProjects, ...IMPACT_BRAND.liveProjects];
  return (
    <>
      <div className={s.grid3}>
        {IMPACT_BRAND.audiences.map((a) => (
          <div key={a.t} className={`panel ${s.pad}`}>
            <h3 className={s.h3}>{a.t}</h3>
            <p className={s.p}>{a.d}</p>
          </div>
        ))}
      </div>
      <div className={`panel ${s.pad}`}>
        <div className="eyebrow-accent" style={{ marginBottom: 8 }}>Collaborate with us</div>
        <ul className={s.checks}>
          {IMPACT_BRAND.collabs.map((c) => (
            <li key={c} className={s.check}>
              <span className={s.box} aria-hidden="true">✓</span>
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className={s.marquee} aria-label={`Live projects: ${IMPACT_BRAND.liveProjects.join(", ")}`}>
        <div className={s.marqueeTrack}>
          {tracks.map((t, i) => (
            <span key={i} aria-hidden="true">{t} *</span>
          ))}
        </div>
      </div>
      <div className={s.chips}>
        {IMPACT_BRAND.cities.map((c) => (
          <span key={c} className="chip">{c}</span>
        ))}
      </div>
      <a className={`btn ${s.cta}`} href={IMPACT_BRAND.cta.href} target="_blank" rel="noreferrer">
        {IMPACT_BRAND.cta.label} →
      </a>
    </>
  );
}

import Link from "next/link";
import ScreenHeader from "@/components/shell/ScreenHeader";
import { MISC_SECTIONS } from "@/lib/routes";
import { SOCIALS, STARTUP_LAUNCH, MIND_NUTRIENTS, IMPACT_BRAND } from "@/lib/content";
import s from "@/components/misc/Misc.module.css";

const LINES: Record<string, string> = {
  "circle-match": "Three questions. One circle that fits.",
  "startup-launch": STARTUP_LAUNCH.line,
  "mind-nutrients": MIND_NUTRIENTS.line,
  "impact-brand": IMPACT_BRAND.line,
};

export default function MiscHub() {
  return (
    <>
      <ScreenHeader eyebrow="04 / MORE" />
      <div className={s.hub}>
        <div className={s.hubLeft}>
          <h1 className={s.hubTitle}>
            More<span style={{ color: "var(--headline-2)" }}>.</span>
          </h1>
          <div>
            <p className={s.hubLine}>Everything else that keeps the network running.</p>
            <div className={s.socials}>
              {SOCIALS.map((x) => (
                <a key={x.href} href={x.href} className="pill" target="_blank" rel="noreferrer">
                  {x.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className={`panel ${s.list}`}>
          {MISC_SECTIONS.map((m, i) => (
            <Link key={m.slug} href={`/misc/${m.slug}`} className={s.row}>
              <span className={s.rowL}>
                <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.rowText}>
                  <span className={s.rowTitle}>{m.title}</span>
                  <span className={s.rowLine}>{LINES[m.slug]}</span>
                </span>
              </span>
              <span className={s.go}>→</span>
            </Link>
          ))}
          <a href={SOCIALS[0].href} className={s.row} target="_blank" rel="noreferrer">
            <span className={s.rowL}>
              <span className={s.num}>05</span>
              <span className={s.rowText}>
                <span className={s.rowTitle}>Join the network</span>
                <span className={s.rowLine}>Hop into the WhatsApp community.</span>
              </span>
            </span>
            <span className={s.go}>→</span>
          </a>
        </div>
      </div>
    </>
  );
}

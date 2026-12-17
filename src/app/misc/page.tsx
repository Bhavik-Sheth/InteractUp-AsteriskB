import Link from "next/link";
import ScreenHeader from "@/components/shell/ScreenHeader";
import { MISC_SECTIONS } from "@/lib/routes";
import { SOCIALS } from "@/lib/content";
import s from "@/components/misc/Misc.module.css";

export default function MiscHub() {
  return (
    <>
      <ScreenHeader />
      <div className={s.hub}>
        <div className={s.hubLeft}>
          <h1 className={s.hubTitle}>
            More<span className="text-orange">.</span>
          </h1>
          <div>
            <p className={s.hubLine}>Everything else that keeps the network running.</p>
            <div className={s.socials}>
              {SOCIALS.map((x) => (
                <a key={x.href} href={x.href} className={s.social} target="_blank" rel="noreferrer">
                  {x.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className={s.list}>
          {MISC_SECTIONS.map((m, i) => (
            <Link key={m.slug} href={`/misc/${m.slug}`} className={s.row}>
              <span className={s.rowL}>
                <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.rowTitle}>{m.title}</span>
              </span>
              <span className={s.num}>→</span>
            </Link>
          ))}
          <a href={SOCIALS[0].href} className={s.row} target="_blank" rel="noreferrer">
            <span className={s.rowL}>
              <span className={s.num}>05</span>
              <span className={s.rowTitle}>Join the network</span>
            </span>
            <span className={s.num}>→</span>
          </a>
        </div>
      </div>
    </>
  );
}

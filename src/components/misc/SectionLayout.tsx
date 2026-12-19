import type { ReactNode } from "react";
import Link from "next/link";
import { Bolt, Crown, Tape } from "@/components/shell/Doodles";
import s from "./Misc.module.css";

// Shared two-column shell for every /misc/<slug> page.
export default function SectionLayout({
  num,
  title,
  line,
  children,
}: {
  num: string;
  title: string;
  line: string;
  children: ReactNode;
}) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <div className={s.section}>
      <div className={s.sLeft}>
        <div className="eyebrow">{num} / MORE</div>
        <h1 className={s.sTitle}>
          {words.join(" ")} <span className="text-orange">{last}</span>
        </h1>
        <p className={s.sLine}>{line}</p>
        <Link href="/misc" className={s.back}>
          ← All of More
        </Link>
        <div className={s.sDeco} aria-hidden="true">
          <Crown size={110} style={{ position: "absolute", left: 0, bottom: 10, transform: "rotate(-8deg)" }} />
          <Bolt size={44} style={{ position: "absolute", left: 140, bottom: 18, transform: "rotate(12deg)" }} />
          <Tape rotate={-6} style={{ left: 10, bottom: 0, width: 90 }} />
        </div>
      </div>
      <div className={`${s.sBody} scroll-y`}>{children}</div>
    </div>
  );
}

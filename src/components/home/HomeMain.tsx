"use client";

import { useState } from "react";
import { HOME_CARDS } from "@/lib/content";
import { Asterisk, Bolt, Scribble } from "@/components/shell/Doodles";
import StackedCards from "./StackedCards";
import KpiDiamond from "./KpiDiamond";
import s from "./Home.module.css";

export default function HomeMain() {
  const [active, setActive] = useState(0);
  return (
    <div className={s.main}>
      <div className={s.rail} aria-hidden="true">
        {HOME_CARDS.map((c, i) => (
          <div key={c.num} className={`${s.seg} ${i === active ? s.segOn : ""}`} />
        ))}
      </div>
      <div className={s.center}>
        <div className={s.head}>
          <h1 className={s.h1}>
            No permission.
            <br />
            <span>No limits.</span>
          </h1>
          <Scribble width={360} style={{ position: "absolute", left: 0, bottom: -16 }} />
          <Asterisk size={34} style={{ position: "absolute", left: 440, top: 112 }} />
          <Bolt size={40} style={{ position: "absolute", left: 372, top: 4 }} />
        </div>
        <StackedCards active={active} onPick={setActive} />
      </div>
      <KpiDiamond />
    </div>
  );
}

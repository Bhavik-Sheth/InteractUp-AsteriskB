"use client";

import { useState } from "react";
import { HOME_CARDS } from "@/lib/content";
import { Asterisk, Bolt, Scribble } from "@/components/shell/Doodles";
import StackedCards from "./StackedCards";
import KpiDiamond from "./KpiDiamond";
import s from "./Home.module.css";

// Doodles are sized in em so they stay attached to the headline at every screen size.
const BOLT = { position: "absolute", left: "100%", top: "-0.12em", marginLeft: "0.22em", width: "0.5em", height: "0.7em" } as const;
const AST = { position: "absolute", left: "100%", bottom: "0.12em", marginLeft: "0.3em", width: "0.42em", height: "0.42em" } as const;
const SCRIBBLE = { position: "absolute", left: 0, bottom: "-0.3em", width: "100%", height: "0.28em" } as const;

export default function HomeMain() {
  const [active, setActive] = useState(0);
  return (
    <div className={s.main}>
      <div className={s.center}>
        <div className={s.head}>
          <h1 className={s.h1}>
            <span className={s.line}>
              No permission.
              <Bolt style={BOLT} />
            </span>
            <br />
            <span className={`${s.line} ${s.hot}`}>
              No limits.
              <Scribble style={SCRIBBLE} />
              <Asterisk style={AST} />
            </span>
          </h1>
        </div>
        <div className={s.body}>
          <div className={s.rail} aria-hidden="true">
            {HOME_CARDS.map((c, i) => (
              <div
                key={c.num}
                className={`${s.seg} ${i === active ? s.segOn : ""}`}
                style={{ height: i === active ? "var(--card-open)" : "var(--card-closed)" }}
              />
            ))}
          </div>
          <StackedCards active={active} onPick={setActive} />
        </div>
      </div>
      <KpiDiamond />
    </div>
  );
}

"use client";

import { HOME_CARDS } from "@/lib/content";
import s from "./Home.module.css";

const ROT = [-1, 1, -0.6, 0.8];

export default function StackedCards({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  return (
    <div className={s.stack}>
      {HOME_CARDS.map((c, i) => {
        const on = i === active;
        return (
          <div
            key={c.num}
            className={s.card}
            style={{
              height: on ? "var(--card-open)" : "var(--card-closed)",
              marginTop: i ? -8 : 0,
              transform: `rotate(${ROT[i % ROT.length]}deg)`,
              background: c.bg,
              color: c.fg,
              zIndex: on ? 9 : i,
            }}
          >
            <button type="button" className={s.cardBtn} aria-expanded={on} onClick={() => onPick(i)}>
              <span className={s.cardLeft}>
                <span className={s.num}>{c.num}</span>
                <span className={s.title}>{c.title}</span>
              </span>
              <span className={s.mark}>{on ? "–" : "+"}</span>
            </button>
            {on && <div className={s.cardBody}>{c.body}</div>}
          </div>
        );
      })}
    </div>
  );
}

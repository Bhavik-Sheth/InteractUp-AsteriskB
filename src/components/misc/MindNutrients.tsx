"use client";

import { useEffect, useState } from "react";
import { MIND_NUTRIENTS } from "@/lib/content";
import s from "./Misc.module.css";

const TOTAL = 10 * 60;

export default function MindNutrients() {
  const [left, setLeft] = useState(TOTAL);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          setRunning(false);
          return 0;
        }
        return l - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <>
      <div className={s.steps}>
        {MIND_NUTRIENTS.how.map((h, i) => (
          <div key={h.t} className={s.stepRow}>
            <span className={s.bigNum}>{i + 1}</span>
            <div>
              <h3 className={s.h3}>{h.t}</h3>
              <p className={s.p}>{h.d}</p>
            </div>
          </div>
        ))}
      </div>
      <div className={`panel ${s.pad}`}>
        <div className="eyebrow-accent">Teach timer demo / 10 minutes</div>
        <div className={s.timer} role="timer" aria-live="off">
          {mm}:{ss}
        </div>
        <div className={s.bar}>
          <div className={s.barFill} style={{ width: `${((TOTAL - left) / TOTAL) * 100}%` }} />
        </div>
        <div className={s.timerBtns}>
          <button type="button" className="btn" disabled={left === 0} onClick={() => setRunning((r) => !r)}>
            {running ? "Pause" : left === TOTAL ? "Start" : "Resume"}
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              setRunning(false);
              setLeft(TOTAL);
            }}
          >
            Reset
          </button>
        </div>
      </div>
      <a className={`btn ${s.cta}`} href={MIND_NUTRIENTS.cta.href} target="_blank" rel="noreferrer">
        {MIND_NUTRIENTS.cta.label} →
      </a>
    </>
  );
}

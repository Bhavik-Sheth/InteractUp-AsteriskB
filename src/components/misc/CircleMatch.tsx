"use client";

import { useState } from "react";
import { CIRCLE_MATCH, ECOSYSTEMS } from "@/lib/content";
import s from "./Misc.module.css";

const PRIORITY_STEP = 1; // question whose answer picks the circle

export default function CircleMatch() {
  const qs = CIRCLE_MATCH.questions;
  const [answers, setAnswers] = useState<string[]>([]);
  const step = answers.length;
  const done = step >= qs.length;
  const result = done ? CIRCLE_MATCH.results[answers[PRIORITY_STEP]] : null;
  const chips = [...ECOSYSTEMS, ...ECOSYSTEMS];

  return (
    <>
      {!done ? (
        <div className={`panel ${s.pad}`}>
          <div className={s.step} aria-label={`Step ${step + 1} of ${qs.length}`}>
            {qs.map((_, i) => (
              <span key={i} className={`${s.dot} ${i < step ? s.dotDone : i === step ? s.dotOn : ""}`}>
                {i + 1}
              </span>
            ))}
          </div>
          <h2 className={s.q}>{qs[step].q}</h2>
          <div className={s.pills}>
            {qs[step].options.map((o) => (
              <button key={o} type="button" className={`pill ${s.opt}`} onClick={() => setAnswers([...answers, o])}>
                {o}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn btn--ghost"
            disabled={step === 0}
            style={{ opacity: step === 0 ? 0.4 : 1 }}
            onClick={() => setAnswers(answers.slice(0, -1))}
          >
            ← Back
          </button>
        </div>
      ) : (
        <div className={`panel ${s.pad} ${s.result}`} aria-live="polite">
          <div className="eyebrow-accent">Your circle</div>
          <div className={s.resultName}>{result?.circle}</div>
          <p className={s.p}>{result?.why}</p>
          <div className={s.answers}>
            {answers.map((a, i) => (
              <span key={i} className="chip">
                {a}
              </span>
            ))}
          </div>
          <button type="button" className="btn" onClick={() => setAnswers([])}>
            Retake
          </button>
        </div>
      )}
      <div className={s.strip} aria-label="All 13 ecosystems">
        <div className={s.stripTrack}>
          {chips.map((e, i) => (
            <span key={i} className="chip" aria-hidden={i >= ECOSYSTEMS.length}>
              {e.title}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

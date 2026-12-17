"use client";

import { useEffect, useRef, useState } from "react";
import { ANNOUNCEMENTS, BOOTH, STREAK, TEAM_PROFILE } from "@/lib/content";
import { useStreak } from "./useStreak";
import s from "./WatchApps.module.css";

// App views shared by the WatchOS overlay (compact, dark) and the /watch/[app] pages (full, paper).
// All team / score / streak numbers are MOCK data (see content.ts), no backend.

export function ProfileApp({ full = false }: { full?: boolean }) {
  const t = TEAM_PROFILE;
  return (
    <div className={s.app} data-full={full}>
      <div className={s.card}>
        <div className={s.big}>{t.team}</div>
        <div className={s.mut}>{t.chapter}</div>
        <div className={s.stats}>
          <div><b>{t.points}</b><span>POINTS</span></div>
          <div><b>#{t.rank}</b><span>RANK</span></div>
        </div>
      </div>
      <div className={s.sect}>
        <h3 className={s.h}>Members</h3>
        <ul className={s.grid}>
          {t.members.map((m) => (
            <li key={m.name}><b>{m.name}</b><span>{m.role}</span></li>
          ))}
        </ul>
      </div>
      <div className={s.sect}>
        <h3 className={s.h}>Badges</h3>
        <div className={s.chips}>
          {t.badges.map((b) => <span key={b} className={s.chip}>{b}</span>)}
        </div>
      </div>
    </div>
  );
}

const R = 44;
const C = 2 * Math.PI * R;

// MOCK scorecard: random but plausible numbers, generated after each run.
function mockScores(): string[] {
  const rnd = (a: number, b: number) => Math.floor(a + Math.random() * (b - a + 1));
  return [`${rnd(68, 94)}`, `${rnd(65, 95)}%`, `${rnd(115, 165)}`, `${rnd(0, 7)}`];
}

export function BoothApp({ full = false }: { full?: boolean }) {
  const [topic, setTopic] = useState(0);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [left, setLeft] = useState<number>(BOOTH.seconds);
  const [scores, setScores] = useState<string[]>([]);
  const endAt = useRef(0);

  useEffect(() => {
    if (phase !== "running") return;
    const id = setInterval(() => {
      const rem = Math.max(0, (endAt.current - Date.now()) / 1000);
      setLeft(rem);
      if (rem <= 0) {
        setPhase("done");
        setScores(mockScores());
      }
    }, 100);
    return () => clearInterval(id);
  }, [phase]);

  const shuffle = () => {
    setTopic((t) => (t + 1 + Math.floor(Math.random() * (BOOTH.topics.length - 1))) % BOOTH.topics.length);
    setPhase("idle");
    setLeft(BOOTH.seconds);
    setScores([]);
  };
  const start = () => {
    endAt.current = Date.now() + BOOTH.seconds * 1000;
    setLeft(BOOTH.seconds);
    setScores([]);
    setPhase("running");
  };
  const stop = () => {
    setPhase("done");
    setScores(mockScores());
  };

  return (
    <div className={s.app} data-full={full}>
      <div className={`${s.card} ${s.topic}`}>{BOOTH.topics[topic]}</div>
      <div className={s.boothMid}>
      <div className={s.timerBox} role="timer" aria-label="Speaking timer">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle className={s.track} cx="50" cy="50" r={R} />
          <circle className={s.prog} cx="50" cy="50" r={R} strokeDasharray={C} strokeDashoffset={C * (1 - left / BOOTH.seconds)} />
        </svg>
        <div className={s.timerNum}>{Math.ceil(left)}s</div>
      </div>
      <div className={s.btns}>
        {phase === "running" ? (
          <button className={s.btn} onClick={stop}>Stop</button>
        ) : (
          <button className={s.btn} onClick={start}>{phase === "done" ? "Again" : "Start"}</button>
        )}
        <button className={s.btn} data-kind="ghost" onClick={shuffle} disabled={phase === "running"}>New topic</button>
      </div>
      </div>
      {phase === "done" && (
        <div className={s.score}>
          {BOOTH.metrics.map((m, i) => (
            <div key={m}><b>{scores[i]}</b><span>{m}</span></div>
          ))}
        </div>
      )}
    </div>
  );
}

export function AnnouncementsApp({ full = false }: { full?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className={`${s.news} ${s.app}`} data-full={full} style={{ display: "grid" }}>
      {ANNOUNCEMENTS.map((a, i) => {
        const shown = full || open === i;
        const inner = (
          <>
            <span className={s.tag}>{a.tag}</span>
            <span className={s.date}>{a.date}</span>
            <span className={s.newsTitle}>{a.title}</span>
            {shown && <span className={s.newsBody}>{a.body}</span>}
          </>
        );
        return (
          <li key={a.title}>
            {full ? (
              <div className={s.newsItem}>{inner}</div>
            ) : (
              <button className={s.newsItem} aria-expanded={shown} onClick={() => setOpen(shown ? null : i)}>{inner}</button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

export function StreakApp({ full = false }: { full?: boolean }) {
  const { current, best, week, checkedIn, todayIdx, checkIn } = useStreak();
  const tiers = STREAK.tiers;
  const nextIdx = tiers.findIndex((t) => t.at > current);
  const next = nextIdx === -1 ? null : tiers[nextIdx];
  const prevAt = nextIdx === -1 ? tiers[tiers.length - 1].at : tiers[nextIdx - 1].at;
  const frac = next ? (current - prevAt) / (next.at - prevAt) : 1;

  const ring = (
    <div className={s.ringBox}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className={s.track} cx="50" cy="50" r={R} />
        <circle className={s.prog} cx="50" cy="50" r={R} strokeDasharray={C} strokeDashoffset={C * (1 - frac)} />
      </svg>
      <div className={s.ringNum}><div>{current}<small>DAY STREAK</small></div></div>
    </div>
  );
  const weekRow = (
    <div className={s.week} aria-label="This week">
      {week.map((on, i) => (
        <div key={i} className={s.dayCol}>
          <span className={s.dot} data-on={on} data-today={i === todayIdx} />
          {DAYS[i]}
        </div>
      ))}
    </div>
  );
  const checkBtn = (
    <button className={s.btn} onClick={checkIn} disabled={checkedIn}>{checkedIn ? "Checked in" : "Check in"}</button>
  );
  const info = (
    <div className={s.mut}>
      Best {best} | {next ? `Next: ${next.name} at ${next.at}` : "Top tier reached"}
    </div>
  );

  if (!full) {
    return (
      <div className={s.app} data-full={false}>
        {ring}
        <div className={s.center}>{info}</div>
        {weekRow}
        <div className={s.btns}>{checkBtn}</div>
      </div>
    );
  }
  return (
    <div className={s.app} data-full>
      <div className={s.streakCols}>
        <div className={`${s.app} ${s.card}`} data-full style={{ gap: 14 }}>
          <div className={s.streakTop} style={{ justifyContent: "flex-start" }}>
            {ring}
            <div>{info}<div style={{ marginTop: 12 }}>{checkBtn}</div></div>
          </div>
          <h3 className={s.h}>This week</h3>
          {weekRow}
        </div>
        <div className={`${s.app} ${s.card}`} data-full style={{ gap: 14 }}>
          <h3 className={s.h}>Tier ladder</h3>
          <ul className={s.ladder}>
            {tiers.map((t) => (
              <li key={t.name} data-reached={current >= t.at}><span>{t.name}</span><span>{t.at}+ days</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className={s.card}>
        <h3 className={s.h}>Rules</h3>
        <ul className={s.rules}>
          {STREAK.rules.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </div>
    </div>
  );
}

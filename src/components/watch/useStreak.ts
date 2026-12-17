"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { STREAK } from "@/lib/content";

// Streak state persisted in localStorage ("iu-streak") and shared by the watch overlay + full page.
// MOCK: starts from STREAK.current / best / week in content.ts; no backend.
const KEY = "iu-streak";
const EVENT = "iu-streak-change";

type StreakState = { current: number; best: number; week: boolean[]; last: string };

const DEFAULT_RAW = JSON.stringify({ current: STREAK.current, best: STREAK.best, week: STREAK.week, last: "" });

const getRaw = () => {
  try {
    return localStorage.getItem(KEY) ?? DEFAULT_RAW;
  } catch {
    return DEFAULT_RAW;
  }
};
const getServerRaw = () => DEFAULT_RAW;

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

const noopSubscribe = () => () => {};
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
// Monday = 0 ... Sunday = 6
export const todayWeekIndex = () => (new Date().getDay() + 6) % 7;

function parse(raw: string): StreakState {
  try {
    return JSON.parse(raw) as StreakState;
  } catch {
    return JSON.parse(DEFAULT_RAW) as StreakState;
  }
}

export function useStreak() {
  const raw = useSyncExternalStore(subscribe, getRaw, getServerRaw);
  // "" on the server so hydration matches; real local date on the client.
  const today = useSyncExternalStore(noopSubscribe, todayKey, () => "");
  const state = useMemo(() => parse(raw), [raw]);

  const checkIn = useCallback(() => {
    const s = parse(getRaw());
    const t = todayKey();
    if (s.last === t) return;
    const week = [...s.week];
    week[todayWeekIndex()] = true;
    const current = s.current + 1;
    const next: StreakState = { current, best: Math.max(s.best, current), week, last: t };
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { ...state, checkedIn: today !== "" && state.last === today, todayIdx: today ? todayWeekIndex() : -1, checkIn };
}

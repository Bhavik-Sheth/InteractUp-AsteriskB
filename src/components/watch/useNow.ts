"use client";

import { useSyncExternalStore } from "react";

function subscribe(cb: () => void) {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
}
const getSec = () => Math.floor(Date.now() / 1000);

// Current time, ticking each second. null on the server / first render (hydration safe).
export function useNow(): Date | null {
  const sec = useSyncExternalStore(subscribe, getSec, () => 0);
  return sec === 0 ? null : new Date(sec * 1000);
}

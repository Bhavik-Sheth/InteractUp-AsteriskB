"use client";

import { useSyncExternalStore } from "react";

import { THEME_KEY, type Theme } from "@/lib/theme";

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
}
const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => "dark" as Theme);
  const setTheme = (t: Theme) => {
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem(THEME_KEY, t);
    } catch {}
  };
  return { theme, setTheme, toggle: () => setTheme(theme === "dark" ? "light" : "dark") };
}

// `compact`: icon only (used in the Home top bar).
export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button type="button" className="pill" style={compact ? { width: 38, padding: 0, justifyContent: "center" } : undefined} onClick={toggle} aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
      <span aria-hidden="true" style={{ display: "inline-block", width: 12, height: 12, borderRadius: "50%", border: "1.5px solid currentColor", background: theme === "dark" ? "linear-gradient(90deg, currentColor 50%, transparent 50%)" : "linear-gradient(90deg, transparent 50%, currentColor 50%)" }} />
      {!compact && (theme === "dark" ? "DARK" : "LIGHT")}
    </button>
  );
}

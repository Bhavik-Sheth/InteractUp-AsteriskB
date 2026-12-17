export type Theme = "dark" | "light";
export const THEME_KEY = "iu-theme";

// Inlined in <head> so the saved theme is applied before first paint (dark by default).
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${THEME_KEY}");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;

// Spatial map of screens. Each screen names its neighbours; the Stage renders a
// side tab (and a clickable stage edge) for each one.

export type Side = "left" | "right" | "bottom" | "top";

export type Neighbour = { href: string; label: string };

export type ScreenDef = {
  title: string;
  neighbours: Partial<Record<Side, Neighbour>>;
};

const HOME: Neighbour = { href: "/", label: "HOME" };

export const MISC_SECTIONS = [
  { slug: "circle-match", title: "Circle Match" },
  { slug: "startup-launch", title: "Startup Launch" },
  { slug: "mind-nutrients", title: "Mind Nutrients" },
  { slug: "impact-brand", title: "Impact & Brand" },
] as const;

export const WATCH_APPS = [
  { slug: "profile", title: "Profile", short: "TEAM" },
  { slug: "booth", title: "Speaker Booth", short: "BOOTH" },
  { slug: "announcements", title: "Announcements", short: "NEWS" },
  { slug: "streak", title: "Streak", short: "STREAK" },
] as const;

export const SCREENS: Record<string, ScreenDef> = {
  "/": {
    title: "Home",
    neighbours: {
      left: { href: "/gallery", label: "GALLERY" },
      right: { href: "/immersion", label: "IMMERSION" },
      bottom: { href: "/misc", label: "MISC" },
    },
  },
  "/gallery": { title: "Gallery", neighbours: { right: HOME } },
  "/immersion": { title: "Immersion", neighbours: { left: HOME } },
  "/misc": { title: "More", neighbours: { top: HOME } },
};

// Misc sub-screens sit below "More" and chain left/right between each other.
MISC_SECTIONS.forEach((s, i) => {
  const prev = MISC_SECTIONS[i - 1];
  const next = MISC_SECTIONS[i + 1];
  SCREENS[`/misc/${s.slug}`] = {
    title: s.title,
    neighbours: {
      top: { href: "/misc", label: "MORE" },
      ...(prev && { left: { href: `/misc/${prev.slug}`, label: prev.title.toUpperCase() } }),
      ...(next && { right: { href: `/misc/${next.slug}`, label: next.title.toUpperCase() } }),
    },
  };
});

// Watch apps open full-screen from the watch; they return home from the top.
WATCH_APPS.forEach((a) => {
  SCREENS[`/watch/${a.slug}`] = { title: a.title, neighbours: { top: HOME } };
});

export function screenFor(pathname: string): ScreenDef {
  return SCREENS[pathname] ?? { title: "", neighbours: { top: HOME } };
}

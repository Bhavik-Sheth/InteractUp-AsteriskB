"use client";

import { AnnouncementsApp, BoothApp, ProfileApp, StreakApp } from "./WatchApps";

export default function WatchFullApp({ slug }: { slug: string }) {
  switch (slug) {
    case "profile": return <ProfileApp full />;
    case "booth": return <BoothApp full />;
    case "announcements": return <AnnouncementsApp full />;
    case "streak": return <StreakApp full />;
    default: return null;
  }
}

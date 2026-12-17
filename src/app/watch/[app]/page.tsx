import { notFound } from "next/navigation";
import ScreenHeader from "@/components/shell/ScreenHeader";
import WatchFullApp from "@/components/watch/WatchFullApp";
import { BOOTH } from "@/lib/content";
import { WATCH_APPS } from "@/lib/routes";

// All params are known at build time (generateStaticParams), so blocking on them is fine.
export const instant = false;

export function generateStaticParams() {
  return WATCH_APPS.map((s) => ({ app: s.slug }));
}

const DESCRIPTIONS: Record<string, string> = {
  profile: "Your team's standing, members and badges. Mock data for now.",
  booth: BOOTH.pitch,
  announcements: "The latest news from across the InteractUp community.",
  streak: "Show up, check in, climb the tiers. Your streak is saved on this device.",
};

export default async function WatchApp({ params }: PageProps<"/watch/[app]">) {
  const { app: slug } = await params;
  const s = WATCH_APPS.find((x) => x.slug === slug);
  if (!s) notFound();
  const words = s.title.toUpperCase().split(" ");
  const last = words.pop();
  return (
    <>
      <ScreenHeader />
      <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "330px 1fr", gap: 28 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingTop: 8 }}>
          <h1 style={{ margin: 0, font: "400 42px/0.95 var(--font-display)", textTransform: "uppercase", overflowWrap: "anywhere" }}>
            {words.join(" ")} <span className="text-orange">{last}</span>
          </h1>
          <p className="body" style={{ margin: 0 }}>{DESCRIPTIONS[s.slug]}</p>
        </div>
        <div className="scroll-y" style={{ padding: "4px 10px 10px 4px" }}>
          <WatchFullApp slug={s.slug} />
        </div>
      </div>
    </>
  );
}

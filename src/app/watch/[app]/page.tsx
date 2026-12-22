import { notFound } from "next/navigation";
import ScreenHeader from "@/components/shell/ScreenHeader";
import WatchFullApp from "@/components/watch/WatchFullApp";
import { BOOTH } from "@/lib/content";
import { WATCH_APPS } from "@/lib/routes";
import Link from "next/link";
import { Crown, Scribble } from "@/components/shell/Doodles";
import w from "./WatchPage.module.css";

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
      <div className={w.split}>
        <div className={w.side}>
          <h1 className={w.title} data-long={last!.length > 10}>
            {words.join(" ")} <span className="text-orange">{last}</span>
          </h1>
          <Scribble width={200} />
          <p className="body" style={{ margin: 0 }}>{DESCRIPTIONS[s.slug]}</p>
          <Link href="/" className="btn btn--paper" style={{ alignSelf: "flex-start" }}>← Home</Link>
          <span className={w.crown}><Crown size={110} /></span>
        </div>
        <div className={`scroll-y ${w.main}`}>
          <WatchFullApp slug={s.slug} />
        </div>
      </div>
    </>
  );
}

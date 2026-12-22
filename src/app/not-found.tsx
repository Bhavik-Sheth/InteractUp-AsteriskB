import Link from "next/link";
import ScreenHeader from "@/components/shell/ScreenHeader";
import { Scribble } from "@/components/shell/Doodles";

// Without this, Next's default 404 turns its text white for dark-mode visitors, on our paper background.
export default function NotFound() {
  return (
    <>
      <ScreenHeader />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", gap: 18 }}>
        <h1 className="uppercase" style={{ font: "400 64px/0.95 var(--font-display)" }}>
          Page not <span className="text-orange">found</span>
        </h1>
        <Scribble width={200} />
        <p className="body" style={{ margin: 0 }}>There is nothing at this address.</p>
        <Link href="/" className="btn">← Home</Link>
      </div>
    </>
  );
}

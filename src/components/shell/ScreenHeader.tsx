import Link from "next/link";

// Header row for every screen except Home (Home uses the LogoNotch instead).
export default function ScreenHeader({ right = "IU // 2026" }: { right?: string }) {
  return (
    <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", flex: "0 0 40px" }}>
      <Link href="/" style={{ font: "400 22px/1 var(--font-display)" }}>
        INTERACTUP<span style={{ fontSize: 12, verticalAlign: "top" }}>®</span>
      </Link>
      <div className="eyebrow">{right}</div>
    </div>
  );
}

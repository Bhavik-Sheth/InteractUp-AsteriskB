import ThemeToggle from "./ThemeToggle";

// Top row for every screen except Home. The logo lives in the frame's top notch,
// so this row shows the screen's eyebrow on the left and the theme toggle on the right.
export default function ScreenHeader({ eyebrow = "IU // 2026" }: { eyebrow?: string }) {
  return (
    <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", flex: "0 0 40px" }}>
      <div className="eyebrow-accent">{eyebrow}</div>
      <ThemeToggle />
    </div>
  );
}

import type { ReactNode } from "react";
import styles from "./Notch.module.css";

export type NotchSide = "top" | "bottom" | "left" | "right";

type Props = {
  side: NotchSide;
  /** Length of the notch's inner (deepest) edge. */
  length: number;
  /** How far the notch reaches into the screen. */
  depth: number;
  /** How far each side leans outwards towards the screen edge (0 = straight sides). */
  slant?: number;
  children: ReactNode;
  className?: string;
};

const F = 14; // flare radius: where the screen outline curves into the notch
const PAD = 16; // fill reaching back over the bezel, so the screen outline is hidden under the notch

/*
  A notch cut into the screen: one SVG path whose outline flows out of the screen's
  edge through a concave flare, runs along the notch, and flows back in.
  Built as a polyline with rounded corners, drawn as if the notch hangs from the top
  edge (u = along the edge, v = depth into the screen), then mapped onto the real side.
*/
function geometry(side: NotchSide, length: number, depth: number, slant: number) {
  const L = length + 2 * F + 2 * slant;
  const D = depth;
  const R = Math.min(D / 2, length / 2, 26); // inner corner radius

  const horizontal = side === "top" || side === "bottom";
  const W = horizontal ? L : D + PAD;
  const H = horizontal ? D + PAD : L;

  const map = (u: number, v: number): [number, number] => {
    const y = v + PAD; // distance from the bezel side of the box
    switch (side) {
      case "top":
        return [u, y];
      case "bottom":
        return [u, H - y];
      case "left":
        return [y, u];
      case "right":
        return [W - y, u];
    }
  };
  const p = (u: number, v: number) => map(u, v).join(" ");

  // Polyline vertices and the corner radius at each.
  const pts: [number, number, number][] = [
    [0, 0, 0],
    [F, 0, F],
    [F + slant, D, R],
    [F + slant + length, D, R],
    [L - F, 0, F],
    [L, 0, 0],
  ];
  let d = `M ${p(0, 0)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1];
    const [x, y, r] = pts[i];
    const [nx, ny] = pts[i + 1];
    const l1 = Math.hypot(x - px, y - py);
    const l2 = Math.hypot(nx - x, ny - y);
    const r1 = Math.min(r, l1 / (i === 1 ? 1 : 2));
    const r2 = Math.min(r, l2 / (i === pts.length - 2 ? 1 : 2));
    const a = [x - ((x - px) / l1) * r1, y - ((y - py) / l1) * r1];
    const b = [x + ((nx - x) / l2) * r2, y + ((ny - y) / l2) * r2];
    d += ` L ${p(a[0], a[1])} Q ${p(x, y)} ${p(b[0], b[1])}`;
  }
  const outline = `${d} L ${p(L, 0)}`;
  const fill = `${outline} L ${p(L, -PAD)} L ${p(0, -PAD)} Z`;
  return { W, H, outline, fill };
}

export default function Notch({ side, length, depth, slant = 0, children, className }: Props) {
  const { W, H, outline, fill } = geometry(side, length, depth, slant);
  return (
    <div className={`${styles.notch} ${styles[side]} ${className ?? ""}`} style={{ width: W, height: H }}>
      <svg className={styles.shape} width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <path className={styles.fill} d={fill} />
        <path className={styles.line} d={outline} />
      </svg>
      <div className={styles.inner} style={innerBox(side, length + 2 * slant, depth)}>
        {children}
      </div>
    </div>
  );
}

// The usable area inside the notch (excluding flares and the bezel overlap).
function innerBox(side: NotchSide, length: number, depth: number) {
  const along = { start: F, size: length };
  const across = { start: PAD, size: depth };
  switch (side) {
    case "top":
      return { left: along.start, width: along.size, top: across.start, height: across.size };
    case "bottom":
      return { left: along.start, width: along.size, bottom: across.start, height: across.size };
    case "left":
      return { top: along.start, height: along.size, left: across.start, width: across.size };
    case "right":
      return { top: along.start, height: along.size, right: across.start, width: across.size };
  }
}

export const NOTCH_PAD = PAD;

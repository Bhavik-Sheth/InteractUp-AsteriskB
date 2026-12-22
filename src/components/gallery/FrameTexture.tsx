"use client";

import { useEffect, useState, type RefObject } from "react";
import Canvas from "@/components/canvasui/Canvas";

const RADIUS = 18; // matches .slot

function roundedRect({ offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h }: HTMLElement) {
  const r = RADIUS;
  const arc = `A${r} ${r} 0 0 1`;
  return `M${x + r} ${y}H${x + w - r}${arc} ${x + w} ${y + r}V${y + h - r}${arc} ${x + w - r} ${y + h}H${x + r}${arc} ${x} ${y + h - r}V${y + r}${arc} ${x + r} ${y}Z`;
}

// Canvas material on every frame. Browsers cap WebGL contexts (about 16), so rather than
// one per tile, a single sheet covers the grid and is clipped to the frames.
export default function FrameTexture({ grid, items }: { grid: RefObject<HTMLDivElement | null>; items: string }) {
  const [sheet, setSheet] = useState({ path: "", height: 0 });

  useEffect(() => {
    const el = grid.current;
    if (!el) return;
    const measure = () => {
      const tiles = [...el.querySelectorAll<HTMLElement>("[data-picture-slot]")];
      setSheet({
        path: tiles.map(roundedRect).join(""),
        height: Math.max(0, ...tiles.map((t) => t.offsetTop + t.offsetHeight)),
      });
    };
    const observer = new ResizeObserver(measure); // also fires once on observe
    observer.observe(el);
    el.querySelectorAll("[data-picture-slot]").forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [grid, items]);

  return (
    <Canvas
      preset="canvas"
      layer="foreground"
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: sheet.height, zIndex: 2, pointerEvents: "none", clipPath: `path("${sheet.path}")` }}
    />
  );
}

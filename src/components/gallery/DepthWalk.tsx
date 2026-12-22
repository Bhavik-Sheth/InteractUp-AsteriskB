"use client";

// The gallery opens as a dense wall of every frame, which scrolling gathers into a spiral with a faint comet trail, that runs down and away into the depth. Scrolling walks into it:
// the front frame swells past you and fades, and the next one comes round the spiral to take its
// place. The perspective is worked out here and applied as 2D transforms on real buttons, so no 3D
// library and the frames stay clickable.

import { useEffect, useRef, useState, type ReactNode } from "react";
import Canvas from "@/components/canvasui/Canvas";
import type { GALLERY } from "@/lib/content";
import styles from "./Gallery.module.css";

type Photo = (typeof GALLERY)[number];
/** The frame as laid out, before it is tilted and scaled about its centre. */
export type Box = { left: number; top: number; width: number; height: number; angle: number; scale: string };

const RADIUS = 18; // matches .slot
const STEP = (75 * Math.PI) / 180; // turn of the spiral between two frames
const PHASE = (-75 * Math.PI) / 180; // puts the front frame on the near left of the spiral
const ZOOM = 1.25; // how much bigger each frame is than the one behind it
const PASS = 1.7; // how much the front frame swells as it goes past

const INTRO = 2; // scroll steps it takes for the opening wall to gather into the spiral
const GAP = 8; // between the frames of the wall

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

/** Where the spiral is, `t` frames ahead of the one at the front, and how big a frame is there. */
function spiral(t: number, W: number, H: number, radius: number) {
  const size = Math.pow(t < 0 ? PASS : ZOOM, -t);
  const reach = radius * (0.6 + 0.4 * Math.min(size, 1)); // the coil tightens with distance
  // Wide stages stagger the frames high and low to fill the height; phones are tall, so they just drop.
  const y = W < 700 ? 0.36 + 1.1 * (1 - size) : 0.5 + 0.2 * (1 - size) - 0.14 * Math.sin((t * 2 * Math.PI) / 3);
  return { x: W * 0.6 + Math.sin(t * STEP + PHASE) * reach, y: H * y, size };
}

function framePath(x: number, y: number, w: number, h: number, r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  const p = (px: number, py: number) => `${(x + px * cos - py * sin).toFixed(1)} ${(y + px * sin + py * cos).toFixed(1)}`;
  const X = w / 2;
  const Y = h / 2;
  const arc = `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 `;
  return `M${p(r - X, -Y)}L${p(X - r, -Y)}${arc}${p(X, r - Y)}L${p(X, Y - r)}${arc}${p(X - r, Y)}L${p(r - X, Y)}${arc}${p(-X, Y - r)}L${p(-X, r - Y)}${arc}${p(r - X, -Y)}Z`;
}

type Props = {
  photos: Photo[];
  litId: Photo["id"] | undefined;
  face: (photo: Photo) => ReactNode;
  onOpen: (index: number) => void;
  /** The hovered or focused frame once it stands still at the front, else null. */
  onLight: (lit: { photo: Photo; box: Box } | null) => void;
};

export default function DepthWalk({ photos, litId, face, onOpen, onLight }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLCanvasElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const el = stage.current!;
    const ctx = trail.current!.getContext("2d")!;
    // Held here because the observer fires once more while leaving, after React has emptied the refs.
    const weave = sheet.current!;
    const touch = matchMedia("(pointer: coarse)").matches;
    const tiles = [...el.querySelectorAll<HTMLElement>("[data-picture-slot]")];
    const count = tiles.length;
    const orange = getComputedStyle(el).getPropertyValue("--orange");

    // `pos` is the index of the card at the front, and below 0 the wall: -INTRO is all wall. No loop.
    let W = 0, H = 0, w = 0, h = 0, radius = 0;
    const end = count - 1;
    let pos = -INTRO, target = -INTRO, raf = 0, last = 0, timer = 0;
    let hot = -1; // hovered or focused frame
    const placed: { x: number; y: number; w: number; h: number; t: number; angle: number; scale: string }[] = [];
    let wall: { x: number; y: number; w: number; h: number }[] = [];

    // Rows of frames stretched to fill the whole stage, about as tall as the pictures are.
    function layWall() {
      const top = W < 700 ? 28 : 46; // clear of the filter pills
      const width = W - 8;
      const height = H - top - 6;
      const rows = clamp(Math.round(Math.sqrt((0.8 * count * height) / width)), 1, count);
      const th = (height - GAP * (rows - 1)) / rows;
      wall = [];
      for (let r = 0; r < rows; r++) {
        const n = Math.floor(count / rows) + (r < count % rows ? 1 : 0);
        const tw = (width - GAP * (n - 1)) / n;
        for (let i = 0; i < n; i++) wall.push({ x: 4 + i * (tw + GAP) + tw / 2, y: top + r * (th + GAP) + th / 2, w: tw, h: th });
      }
    }

    function relight() {
      const c = placed[hot];
      // In the spiral only the cards standing near the front burn.
      if (!c || raf || (pos >= 0 && (c.t < -0.1 || c.t > 2.1))) return onLight(null);
      const rect = el.getBoundingClientRect();
      onLight({ photo: photos[hot], box: { left: rect.left + c.x - c.w / 2, top: rect.top + c.y - c.h / 2, width: c.w, height: c.h, angle: c.angle, scale: c.scale } });
    }

    // A comet trail streaming from the front frame into the depth, as far as there are frames. Faint
    // shapes of different widths, each tapering to nothing, stack into a soft glow.
    function drawTrail(strength: number) {
      ctx.clearRect(0, 0, W, H);
      const length = Math.min(end - Math.max(pos, 0), 3.6);
      if (length <= 0) return;
      ctx.fillStyle = orange;
      ctx.globalAlpha = 0.045 * strength;
      const points = Array.from({ length: 121 }, (_, i) => spiral((length * i) / 120, W, H, radius));
      for (const width of [90, 56, 32, 16, 5]) {
        const sides = points.map((p, i) => {
          const a = points[Math.max(i - 1, 0)];
          const b = points[Math.min(i + 1, 120)];
          const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          const half = (width / 2) * p.size * (1 - i / 120);
          const dx = (-(b.y - a.y) / d) * half;
          const dy = ((b.x - a.x) / d) * half;
          return [p.x + dx, p.y + dy, p.x - dx, p.y - dy];
        });
        ctx.beginPath();
        for (const [x, y] of sides) ctx.lineTo(x, y);
        for (const [, , x, y] of sides.reverse()) ctx.lineTo(x, y);
        ctx.fill();
      }
    }

    function draw(velocity: number) {
      const zoom = 1 + Math.min(Math.abs(velocity) * 0.05, 0.1); // frames swell with speed
      let path = "";
      const gather = clamp(1 + pos / INTRO, 0, 1); // 0 is the wall, 1 the spiral
      tiles.forEach((tile, j) => {
        const t = j - Math.max(pos, 0);
        const p = spiral(t, W, H, radius);
        const sc = p.size * zoom;
        const sx = sc * (0.85 + 0.15 * Math.cos(t * STEP)); // turned with the spiral
        const faded = clamp(1 + t, 0, 1) * clamp(4 - t, 0, 1); // passed ones fade as they swell
        const soft = faded ? clamp(t < 0 ? -t * 4 : (t - 2) * 1.2, 0, 4) : 0; // depth of field

        // The frames leave the wall one after another.
        const own = clamp(gather * 1.35 - (j / count) * 0.35, 0, 1);
        const ease = own * own * (3 - 2 * own);
        const mix = (from: number, to: number) => from + (to - from) * ease;
        const c = wall[j];
        const x = mix(c.x, p.x);
        const y = mix(c.y, p.y);
        const tw = mix(c.w, w);
        const th = mix(c.h, h);
        const X = mix(1, sx);
        const Y = mix(1, sc);
        const angle = mix(0, clamp(t * 3, -6, 9));
        const opacity = mix(1, faded);
        const blur = soft * ease;
        tile.style.width = `${tw}px`;
        tile.style.height = `${th}px`;
        tile.style.transform = `translate(${x - tw / 2}px, ${y - th / 2}px) rotate(${angle}deg) scale(${X}, ${Y})`;
        tile.style.zIndex = String(Math.min(Math.round(p.size * 1000), 1999)); // under the canvas sheet
        tile.style.opacity = String(opacity);
        tile.style.filter = blur ? `blur(${blur}px)` : "";
        // Faded frames stay focusable, so Tab can still walk to them.
        tile.style.visibility = "visible";
        tile.style.pointerEvents = opacity < 0.3 || t < -0.4 ? "none" : "auto";
        placed[j] = { x, y, w: tw, h: th, t, angle, scale: `${X} ${Y}` };
        if (opacity > 0.35) path += framePath(x, y, tw * X, th * Y, RADIUS * X, angle);
      });
      weave.style.clipPath = `path("${path || "M0 0Z"}")`;
      drawTrail(gather * gather);
      const hint = touch ? "swipe sideways" : gather < 0.99 ? "scroll to explore" : "scroll or drag";
      setLabel(`${gather < 0.99 ? `${count} frames` : `${Math.round(pos) + 1} of ${count}`} · ${hint}`);
    }

    function tick(now: number) {
      const dt = clamp((now - last) / 1000, 0.001, 0.05);
      last = now;
      const before = pos;
      pos += (target - pos) * (1 - Math.exp(-dt * 3.2)); // glide speed
      const done = Math.abs(target - pos) < 0.002;
      if (done) pos = target;
      draw(done ? 0 : (pos - before) / dt);
      raf = done ? 0 : requestAnimationFrame(tick);
      if (done) relight();
    }

    function go(next: number) {
      target = clamp(next, -INTRO, end);
      if (raf || target === pos) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
      onLight(null);
    }
    // Come to rest on a card, carrying on in the direction of travel.
    // The wall can be left half gathered.
    const snap = (dir: number) => {
      if (target >= 0) go(dir > 0 ? Math.ceil(target - 0.08) : Math.floor(target + 0.08));
    };

    function onWheel(e: WheelEvent) {
      e.preventDefault();
      const delta = (Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * (e.deltaMode === 1 ? 40 : 1);
      go(target + delta / 600);
      clearTimeout(timer);
      timer = window.setTimeout(() => snap(delta), 180);
    }

    let start: { x: number; y: number } | null = null;
    let dragged = false;
    let dir = 0;
    function onDown(e: PointerEvent) {
      dragged = false;
      if (e.button === 0) start = { x: e.clientX, y: e.clientY };
    }
    function onMove(e: PointerEvent) {
      if (!start) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (!dragged) {
        if (Math.hypot(dx, dy) < 6) return;
        dragged = true;
        el.setPointerCapture(e.pointerId);
      }
      const move = -(Math.abs(dx) > Math.abs(dy) ? dx : dy);
      if (move) dir = move;
      clearTimeout(timer);
      go(target + move / 360);
      start = { x: e.clientX, y: e.clientY };
    }
    function onUp() {
      if (start && dragged) snap(dir);
      start = null;
    }
    // A drag must not open the frame it ends on.
    function onClick(e: MouseEvent) {
      if (!dragged) return;
      e.preventDefault();
      e.stopPropagation();
    }

    function onKey(e: KeyboardEvent) {
      const step = ["ArrowRight", "ArrowDown", "PageDown"].includes(e.key) ? 1 : ["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key) ? -1 : 0;
      if (!step || e.altKey || e.ctrlKey || e.metaKey || document.querySelector("[aria-modal]")) return;
      e.preventDefault();
      const next = target < 0 ? (step > 0 ? 0 : -INTRO) : Math.round(target) + step;
      go(next < 0 ? -INTRO : next);
    }

    const indexOf = (node: EventTarget | null) => {
      const tile = (node as Element | null)?.closest?.("[data-picture-slot]");
      return tile ? tiles.indexOf(tile as HTMLElement) : -1;
    };
    function onOver(e: PointerEvent) {
      hot = indexOf(e.target);
      relight();
    }
    function onOut() {
      hot = -1;
      relight();
    }
    function onFocus(e: FocusEvent) {
      const i = indexOf(e.target);
      if (i < 0 || !(e.target as Element).matches(":focus-visible")) return;
      hot = i;
      if (target >= 0) go(i);
      relight();
    }

    const observer = new ResizeObserver(() => {
      W = el.clientWidth;
      H = el.clientHeight;
      const narrow = W < 700;
      h = Math.min(H * (narrow ? 0.55 : 0.8), (W * (narrow ? 0.56 : 0.25)) / 0.75);
      w = h * 0.75;
      radius = W * (narrow ? 0.32 : 0.36);
      layWall();
      target = pos = pos < 0 ? pos : Math.round(pos);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.canvas.width = W * dpr;
      ctx.canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
      relight();
    });
    observer.observe(el);

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("click", onClick, true);
    el.addEventListener("keydown", onKey);
    el.addEventListener("pointerover", onOver);
    el.addEventListener("pointerleave", onOut);
    el.addEventListener("focusin", onFocus);
    el.addEventListener("focusout", onOut);
    window.addEventListener("scroll", relight, true);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("click", onClick, true);
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("pointerover", onOver);
      el.removeEventListener("pointerleave", onOut);
      el.removeEventListener("focusin", onFocus);
      el.removeEventListener("focusout", onOut);
      window.removeEventListener("scroll", relight, true);
    };
  }, [photos, onLight]);

  return (
    <div ref={stage} className={styles.walk} role="region" aria-label="Photos. Scroll, drag or use the arrow keys to move through them." tabIndex={0} onDragStart={(e) => e.preventDefault()}>
      <canvas ref={trail} className={styles.trail} aria-hidden="true" />
      {photos.map((p, i) => (
        <button
          key={p.id}
          type="button"
          data-picture-slot=""
          className={`${styles.slot} ${litId === p.id ? styles.lit : ""}`}
          onClick={() => onOpen(i)}
          aria-label={`Open ${p.title}`}
        >
          {face(p)}
        </button>
      ))}
      {/* Canvas material on every frame: browsers cap WebGL contexts, so one sheet clipped to the frames. */}
      <div ref={sheet} className={styles.sheet} aria-hidden="true">
        <Canvas preset="canvas" layer="foreground" style={{ position: "absolute", inset: 0 }} />
      </div>
      <span className={styles.count}>{label}</span>
    </div>
  );
}

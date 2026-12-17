import type { CSSProperties } from "react";

// Hand-drawn marks from the design system. Position them with `style`.
type P = { size?: number; color?: string; style?: CSSProperties };

export function Asterisk({ size = 34, color = "var(--ink)", style }: P) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 60 60" stroke={color} strokeWidth={6} strokeLinecap="round" style={style}>
      <path d="M30 6 V54 M6 30 H54 M13 13 L47 47 M47 13 L13 47" />
    </svg>
  );
}

export function Bolt({ size = 40, style }: P) {
  return (
    <svg aria-hidden="true" width={size} height={size * 1.4} viewBox="0 0 64 90" fill="var(--orange)" stroke="var(--ink)" strokeWidth={4} strokeLinejoin="round" style={style}>
      <path d="M38 4 L8 50 H30 L22 86 L58 34 H36 Z" />
    </svg>
  );
}

export function Crown({ size = 64, style }: P) {
  return (
    <svg aria-hidden="true" width={size} height={size * 0.75} viewBox="0 0 150 110" fill="none" stroke="var(--ink)" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path d="M14 92 L8 28 L44 58 L74 12 L104 58 L140 24 L132 92 Z" />
      <path d="M20 104 C60 98 100 108 130 100" />
    </svg>
  );
}

export function Scribble({ width = 360, style }: { width?: number; style?: CSSProperties }) {
  return (
    <svg aria-hidden="true" width={width} height={20} viewBox="0 0 360 20" preserveAspectRatio="none" fill="none" stroke="var(--ink)" strokeWidth={4} strokeLinecap="round" style={style}>
      <path d="M4 14 C60 2 120 18 190 8 S300 14 356 4" />
    </svg>
  );
}

export function Tape({ rotate = -8, style }: { rotate?: number; style?: CSSProperties }) {
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", width: 100, height: 26, background: "rgba(232,220,160,.9)", transform: `rotate(${rotate}deg)`, zIndex: 2, ...style }}
    />
  );
}

// Sparse grey grain over the whole stage: specks and smudges, never a flat overlay.
export default function TextureLayer({ opacity = "var(--grain-opacity)" }: { opacity?: number | string }) {
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", mixBlendMode: "multiply", opacity, zIndex: 4 }}
    >
      <svg width="100%" height="100%">
        <defs>
          <filter id="iu-specks" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={7} />
            <feColorMatrix values="0 0 0 0 0.36  0 0 0 0 0.38  0 0 0 0 0.41  14 0 0 0 -10.4" />
          </filter>
          <filter id="iu-smudge" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.006 0.011" numOctaves={3} seed={21} />
            <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.47  0 0 0 0 0.5  9 0 0 0 -6.7" />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#iu-smudge)" opacity=".45" />
        <rect width="100%" height="100%" filter="url(#iu-specks)" />
      </svg>
    </div>
  );
}

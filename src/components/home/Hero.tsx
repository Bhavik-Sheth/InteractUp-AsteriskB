import s from "./Hero.module.css";

function Person({ x, y, k, tone }: { x: number; y: number; k: number; tone: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} fill={tone}>
      <ellipse cx="0" cy="-60" rx="22" ry="27" />
      <path d="M-70 60 C-66 0 -30 -26 0 -26 C30 -26 66 0 70 60 Z" />
    </g>
  );
}

export default function Hero() {
  return (
    <section className={`panel ${s.hero}`}>
      <div className={s.heroText}>
        <div className={s.eyebrow}>What it&apos;s about:</div>
        <h1 className={s.headline}>
          <span style={{ color: "var(--headline-1)" }}>No permission.</span>
          <span style={{ color: "var(--headline-2)" }}>No limits.</span>
        </h1>
        <p className={s.sub}>
          A generation that creates its own opportunities.
          <br />
          India&apos;s largest youth network.
        </p>
      </div>
      {/* Collage is a CSS/SVG placeholder. To use a real photo, drop /public/hero.jpg and
          render <img src="/hero.jpg" alt="" className={s.photo} /> inside .collage. */}
      <div className={s.collage} aria-hidden="true">
        <svg className={s.art} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="hero-dots" width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="1.1" fill="#fff" opacity="0.12" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#hero-dots)" />
          {/* globe / grid sketch */}
          <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" className={s.sketch}>
            <circle cx="338" cy="52" r="26" />
            <ellipse cx="338" cy="52" rx="11" ry="26" />
            <path d="M312 52h52M316 38h44M316 66h44" />
          </g>
          {/* lime brush stroke */}
          <path
            d="M60 300 L130 168 L150 176 L176 120 L214 132 L252 76 L400 120 L400 168 L318 186 L330 214 L236 236 L226 300 Z"
            fill="var(--lime)"
            opacity="0.95"
          />
          {/* people silhouettes */}
          <Person x={120} y={236} k={0.9} tone="#5b5b5b" />
          <Person x={300} y={226} k={0.8} tone="#777" />
          <Person x={210} y={250} k={1.25} tone="#2c2c2c" />
          {/* orange slash */}
          <path d="M290 300 L400 196 L400 236 L340 300 Z" fill="var(--orange)" />
          {/* torn paper strip */}
          <path
            d="M0 284 L22 279 L40 285 L66 278 L92 286 L120 279 L150 285 L182 278 L214 286 L246 279 L280 285 L316 278 L350 286 L400 280 L400 300 L0 300 Z"
            fill="var(--lime)"
          />
          {/* crown doodle */}
          <path
            d="M52 66 L58 38 L72 54 L84 32 L96 54 L110 38 L114 66 Z"
            fill="none"
            stroke="var(--lime)"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
        <div className={s.fade} />
      </div>
    </section>
  );
}

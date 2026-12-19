# InteractUp — UI revamp

Website for **InteractUp**, India's largest youth network (45+ colleges, 6000+ young minds, 100+ events).
The whole site is one framed "device": a paper screen sitting on a bezel. You move between screens by clicking the bezel edges (or Alt + arrow keys; on phones, the bottom bar).

```
            HOME
 GALLERY ←   ↓   → IMMERSION
            MORE → Circle Match ↔ Startup Launch ↔ Mind Nutrients ↔ Impact & Brand
```

## Highlights
- **Live smartwatch**: the dial on Home tells real time; click it for a tiny watch OS (crown = scroll wheel / arrow keys) with Team, Speaker Booth, News and Streak apps.
- **Speaker Booth**: random topic, 30-second timer, instant scorecard.
- **Streak**: daily check-in saved on your device, with a tier ladder.
- **Circle Match**: three questions, one community that fits you.
- Poster-style brand: Tektur headlines, JetBrains Mono body, 3px ink outlines, hard shadows, lime + orange accents, hand-drawn doodles.
- Responsive from phones to wide desktops; respects reduced-motion.

## Run it
```bash
npm install
npm run dev   # http://localhost:3000
```

## Stack
Next.js 16 (App Router), React 19, TypeScript, CSS Modules. No UI libraries, no backend (team and streak numbers are mock data).

Brand rules: `Design_System/README.md`. All copy: `src/lib/content.ts`.

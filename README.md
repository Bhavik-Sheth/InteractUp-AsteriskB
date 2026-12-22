<div align="center">

# INTERACTUP®

### No permission. No limits.

**A UI revamp of the InteractUp website, by Team AsteriskB.**

India's largest youth network · 45+ colleges · 6000+ young minds · 100+ events

[Live website](#) · [Walkthrough video](#) · [Design system](Design_System/README.md)

<!-- TODO: replace the two "#" links above with the live site and video URLs -->

</div>

---

## Contents

- [Concept](#concept)
- [Site map](#site-map)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Architecture](#architecture)
- [Design system](#design-system)
- [Accessibility](#accessibility)
- [Limitations](#limitations)
- [AI tools disclosure](#ai-tools-disclosure)
- [Team](#team)

## Concept

InteractUp is India's largest youth network: a free public speaking and leadership community for students, working professionals and founders.

This revamp turns the website into a single framed **"device"**: a paper screen sitting on a darker bezel. The frame itself is the navigation. Instead of a menu bar, you click a bezel edge (or press **Alt + arrow keys**, or use the **bottom bar on phones**) and the next screen slides in. Every screen knows its neighbours, so the site works like a small map you move around in.

The look follows the brand's own voice: loud, poster-like and hand-made.

## Site map

```
                         HOME
        GALLERY  ←        ↓        →  IMMERSION
                         MORE
                          ↓
  Circle Match ↔ Startup Launch ↔ Mind Nutrients ↔ Impact & Brand
```

| Screen | Route | Where it sits | What is on it |
| --- | --- | --- | --- |
| Home | `/` | Centre | Headline, four expandable story cards, KPI diamond, live watch dial, footer strip |
| Gallery | `/gallery` | Left of Home | Black-and-white posters on a spiral you scroll into, with filters and a full-screen viewer |
| Immersion | `/immersion` | Right of Home | University Immersion Program hero; play button opens program details |
| More | `/misc` | Below Home | Hub for the four sub-pages and Join the network |
| More sub-pages | `/misc/[slug]` | Below More, chained left/right | Circle Match, Startup Launch, Mind Nutrients, Impact & Brand |
| Watch apps | `/watch/[app]` | Open from the watch | Team (Profile), Speaker Booth, News (Announcements), Streak |

## Features

### Navigation
- **Bezel edges**: click any labelled edge to slide to that neighbour.
- **Keyboard**: Alt + arrow keys move between screens; plain arrows stay with inputs and scrolling.
- **Phones**: bezel edges become a bottom bar with large buttons.
- **Intro tour**: short auto-playing walkthrough on first visit. Pause, step with arrow keys, close with Escape, replay from the Tour button.

### Home
- Headline "No permission. No limits." with the last line in orange.
- Stacked cards: What it's about, Everything under a roof (13 ecosystems), Active comps, Work promos. Each opens to tell more.
- KPI diamond cycling through 45+ colleges, 6000+ young minds, 100+ events.
- Live watch dial showing real time.

### The smartwatch
Click the dial to open a tiny watch OS. The crown is the scroll wheel or up/down arrow keys; click the crown to open an app, the side button goes back, **OPEN FULL** shows the app full screen.

- **Team (Profile)**: team, chapter, points, rank, members, badges.
- **Speaker Booth**: random speaking topic, 30-second timer, instant scorecard (fluency, topic relevance, pace, filler words).
- **News (Announcements)**: latest network updates.
- **Streak**: daily check-in saved on the visitor's device, with a tier ladder: Newcomer, Speaker (5), Orator (15), Leader (30).

### Gallery
- Filters: All, Leader Talks, Debates & Battles, Reels, Workshops.
- Scroll, drag or use the arrow keys through the gallery: it opens as a dense wall of every poster, which gathers into a spiral with a faint comet trail. From there the front one zooms past and fades as the next comes round to take its place.
- Canvas weave on every frame and a neon blue flame on the hovered one.
- Full-screen viewer with previous / next and close.

### Immersion
- University Immersion Program, New Delhi Edition: 2–7 days, 20+ students per cohort, from ₹3,000 per student per day.
- Play button opens the learning cycle (Applied Simulation, Facilitated Debrief, 360° Observation, Faculty Insights) and 12 competencies.

### More
- **Circle Match**: three questions (who you are, what you want to improve, time per week) recommend the circle that fits you, with the reason.
- **Startup Launch**: weekly check-ins, MVP testing, co-founder match, venture pitching, with a link to submit a pitch.
- **Mind Nutrients**: invite-only weekly peer-learning batches of 6–7; each member teaches a topic in 10 minutes.
- **Impact & Brand**: audiences, collaboration formats, live project types and cities, with a WhatsApp link for partners.
- **Join the network**: WhatsApp community, LinkedIn, Instagram.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| UI | React 19 |
| Language | TypeScript 5 |
| Styling | CSS Modules + CSS variables (design tokens). No Tailwind, no UI libraries |
| Fonts | Tektur and JetBrains Mono via `next/font/google` |
| Code quality | ESLint 10 with `eslint-config-next`, TypeScript type checks |
| Backend | None. Team, streak and scorecard numbers are mock data |

## Getting started

**Prerequisites:** Node.js and npm.

```bash
git clone https://github.com/Bhavik-Sheth/InteractUp-AsteriskB.git
cd InteractUp-AsteriskB
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
```

## Project structure

```
.
├── Design_System/          # Brand rules, tokens and component docs
│   ├── README.md           # Brand rules (start here)
│   ├── tokens.json / tokens.css
│   ├── components/         # One README + HTML preview per component
│   └── api/                # Component and token API docs
├── docs/
│   ├── mockups/            # Static HTML mockups of each screen
│   └── CODER_BRIEF.md      # Build brief: rules, file ownership, checks
├── final_1_mockup.html     # Final combined mockup
├── public/
└── src/
    ├── app/                # Routes: /, /gallery, /immersion, /misc, /misc/[slug], /watch/[app]
    │   ├── layout.tsx      # Root layout, renders the Stage shell once
    │   ├── tokens.css      # Design tokens used by the site
    │   └── globals.css
    ├── components/
    │   ├── shell/          # Stage (bezel + screen), TextureLayer, Doodles, ScreenHeader
    │   ├── home/           # HomeMain, StackedCards, KpiDiamond, NavPills, LogoNotch, FooterStrip
    │   ├── gallery/        # GalleryView, DepthWalk
    │   ├── immersion/      # ImmersionView
    │   ├── misc/           # CircleMatch, StartupLaunch, MindNutrients, ImpactBrand
    │   ├── watch/          # WatchDial, WatchOS, WatchApps, useNow, useStreak
    │   └── tour/           # IntroTour, TourButton
    └── lib/
        ├── routes.ts       # Spatial route map (each screen's neighbours)
        └── content.ts      # All copy and data
```

## Architecture

- **One shell**: `Stage.tsx` renders the bezel, paper screen, grid and grain once, in the root layout. Each page renders only its screen's contents.
- **Spatial route map**: `src/lib/routes.ts` names each screen's neighbours. The shell reads it to draw edge tabs, the phone bar and keyboard shortcuts, so adding a screen is one entry.
- **Single content file**: all copy and data live in `src/lib/content.ts`, seeded from the existing interactup.in site. Mock values are marked `MOCK`.
- **Shared tokens**: `tokens.css` defines colours, spacing, radii, shadows and type classes; components use them via CSS Modules.
- **Local state only**: streak progress and "tour seen" are saved in `localStorage`.

## Design system

Full rules: [`Design_System/README.md`](Design_System/README.md). Tokens: `tokens.json` / `tokens.css`.

| Rule | Detail |
| --- | --- |
| Colour | Ink `#151515` and paper `#FBF8EE` carry everything. Lime `#D4FF1F` and orange `#FF4D12` are the only accents, always full saturation. Orange as text only at 24px+. |
| Type | Tektur, uppercase, for headlines, titles, labels. JetBrains Mono for body and UI. Last line of every headline is orange. |
| Outlines & depth | Every container has a 3px ink outline. Hard offset shadows only, never blurred. |
| Frame | Darker bezel plate behind, paper screen on top, separated by a cast shadow. |
| Texture | Sparse grey grain (specks and smudges) over every screen. |
| Iconography | No icon set. Hand-drawn doodles (crown, bolt, asterisk, scribble) and tape strips; arrows are text glyphs. No emoji. |
| Numbers | Only real figures: 45+ colleges, 6000+ young minds, 100+ events. |
| Motion | 0.25s height change when a card opens; off under reduced motion. |

Components: FrameBezel, LogoNotch, NavPill, StackedCards, KpiDiamond, WatchDial, FooterStrip, Doodles, TextureLayer.

## Accessibility

- Keyboard support across navigation, the watch, the tour and the gallery viewer.
- ARIA labels and dialog roles on interactive overlays.
- Reduced-motion setting respected site-wide, except in the gallery, whose walk and hover flame always animate.
- Colour pairs chosen for contrast (e.g. ink on orange passes 4.5:1).

## Limitations

- No backend: team profile, streak starting values and Speaker Booth scores are mock data.
- Gallery reels stream from interactup.in.

## AI tools disclosure

We used **Claude (Anthropic) via Claude Code** as a coding and review partner. The team set the direction and rules; AI helped with execution:

- **Code**: writing and refactoring components, layouts and interactions.
- **UI review**: headless-browser screenshots at desktop and mobile sizes, a prioritised fix list, before / after comparisons.
- **Documentation**: drafting the README, submission document and project documentation.

Every change had to pass TypeScript type checks and ESLint. All AI-assisted output was reviewed, tested and integrated by the team.

## Team

**Team AsteriskB**

| Name | GitHub |
| --- | --- |
| Bhavik Sheth |  Bhavik-Sheth |
| Parvati Iyer |  parvatiiyer  |

<!-- TODO: fill in team members -->

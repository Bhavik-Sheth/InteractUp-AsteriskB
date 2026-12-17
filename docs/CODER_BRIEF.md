# Coder brief (shared by all section coders)

Repo: `C:\College\Hackathons\InteractUp\InteractUp-AsteriskB` — Next.js 16 App Router, React 19, TypeScript, plain CSS (CSS Modules + CSS variables). No Tailwind. No new npm dependencies.
Next 16 notes: `params` is a Promise (`const { slug } = await params`), global `PageProps<"/route">` type exists. Client components need `"use client"`. If unsure about an API, read `node_modules/next/dist/docs/`.

## Read first
- `Design_System/README.md` — brand rules (MUST follow: uppercase Tektur headlines with the last line orange, JetBrains Mono body, 3px ink outlines on every container, hard offset shadows `var(--shadow-hard)` never blurred, lime/orange only accents, no emoji, no icon set — use doodles and text-glyph arrows).
- `src/app/tokens.css` — all CSS variables (colors, spacing, radii, shadows, `--font-display`, `--font-mono`, `--text-*` shorthands) and type classes `.display-xl .display .title .label .body .body-sm .eyebrow`.
- `src/app/globals.css` — helpers `.card .btn .btn--ink .btn--paper .screen-fill .scroll-y .uppercase .text-orange .text-lime`.
- `src/components/shell/Stage.tsx` — the shell. It renders the full-window bezel, paper screen, grid and grain; the bezel edges (33px strips around the screen) are the navigation — there are no buttons. **Your page only renders the screen's contents.** Your page's root children land inside a flex column (`gap: 14px`, padding `22px 26px`) whose size follows the window (~1370×830 at 1440×960, ~730×470 at 800×600). It is a size container, so use `cqh`/`cqw` with clamp() to scale. Content must fit that box: no page scroll; use `.scroll-y` on an inner region if needed.
- `src/components/shell/ScreenHeader.tsx` (wordmark + "IU // 2026" header row for non-home screens), `src/components/shell/Doodles.tsx` (Asterisk, Bolt, Crown, Scribble, Tape).
- `src/lib/content.ts` — ALL copy/data. Use it; don't invent stats (only 45+ / 6000+ / 100+).
- `src/lib/routes.ts` — route map, `MISC_SECTIONS`, `WATCH_APPS`.
- Mockups (static HTML of the original prototype, inline styles): `docs/mockups/mock_home.html`, `mock_gallery.html`, `mock_immersion.html`, `mock_misc.html`. Match their look closely.

## Rules
- Only create/edit files you are assigned. Do NOT edit `globals.css`, `tokens.css`, `content.ts`, `routes.ts`, `layout.tsx`, or anything in `src/components/shell/`. If you need extra data, put it in a constants file inside your own folder.
- Style with a CSS Module next to your component (`X.module.css`) using the tokens. Inline styles ok for one-offs.
- Interactions must actually work (state, keyboard where sensible, `aria-*`). Respect `prefers-reduced-motion` (global CSS already zeroes animations).
- Use `next/link` for internal links; external links get `target="_blank" rel="noreferrer"`.
- Photos are placeholders: dark grey slot (#2f2f2f/#3a3a3a), grayscale filter, ink outline, label text. If `src` is set, render `next/image` with grayscale.
- Verify before finishing: `npx tsc --noEmit` and `npx eslint <your files>` must pass for your files. **Do NOT run `npm run build` or `npm run dev`** (other coders are working in parallel; the lead will build).
- Keep code simple and readable — this is a base the team will extend.
- Final report: list files created and anything left unfinished, in under 120 words.

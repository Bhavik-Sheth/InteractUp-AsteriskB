# Theme restyle brief (dark + light dashboard look)

Repo: `C:\College\Hackathons\InteractUp\InteractUp-AsteriskB`, branch `dark-mode`. Next.js 16 App Router, React 19, TS, CSS Modules. No Tailwind, no new deps. Read `docs/CODER_BRIEF.md` for the general rules (file ownership, verify with `npx tsc --noEmit` + `npx eslint <your files>`, do NOT run build/dev).

## What changed
The site is moving to a **dashboard look** (reference: `docs/reference/dashboard-dark.png` — open it with your Read tool. That image IS the whole site; the screen sits inside a deep bezel that fills the window) in **two themes**, toggled by `<html data-theme="dark|light">`:
- **Dark** (default): near-black panels, thin 1.5px lines, lime glow on key elements, lime accent text.
- **Light**: the *same components and layout* on paper colours with ink lines and hard offset shadows (no glow), ink accent text, orange highlights.

Fonts stay: **Tektur** (`var(--font-display)`) for headlines/labels/numbers, **JetBrains Mono** (`var(--font-mono)`) for body/UI. Headlines uppercase. No emoji.

## Use ONLY semantic tokens (from `src/app/theme.css`)
Never hardcode colours and never use the raw palette (`--ink`, `--paper`, `--paper-raised`, `--white`, `--stage`) for surfaces/text — they don't flip with the theme. Exceptions: `--lime`/`--orange` as fills that are lime/orange in both themes, and `--ink` as text ON a lime/orange fill (prefer `--on-accent` / `--on-hot`).
- Surfaces: `--screen` (page bg, already drawn), `--surface` (panels), `--surface-2` (rows/chips/inputs), `--surface-3` (hover, bar tracks)
- Lines: `--line` (panel borders), `--line-strong` (pills/chips), border width `--panel-line-w`
- Text: `--text`, `--text-dim`, `--text-faint`
- Accent: `--accent` (fill) + `--on-accent` (text on it), `--accent-text` (accent as text), `--accent-soft` (tinted bg), `--hot` (orange: live dots, alerts) + `--on-hot`
- Headlines: line 1 `--headline-1`, last line `--headline-2`
- Depth: `--panel-shadow`, `--glow` (key element), `--glow-sm`; overlays use `--scrim`
- Radii: `--radius-panel` (16px), `--radius-row` (10px), `--radius-pill`
- Photos: `--photo-bg`, `--photo-filter`

Global helper classes (`src/app/globals.css`): `.panel` (= `.card`), `.pill`, `.pill--accent`, `.chip`, `.btn` (lime), `.btn--ghost`, `.eyebrow-accent`, `.dim`, `.scroll-y`, plus type classes from tokens.css. Use `ThemeToggle` / `useTheme()` from `src/components/shell/ThemeToggle.tsx` if you need the current theme in JS (rarely).

## Component style (match the reference)
- Panels: `.panel` look — rounded 16px, thin line, eyebrow title in `--accent-text` uppercase (e.g. "ACTIVE COMPS"), a dim subtitle line, then rows.
- Rows: `--surface-2`, radius 10px, thin `--line`, 40–48px tall, trailing small square icon button with "→".
- Pills: `.pill` for nav/filters; active = `--accent` fill + `--on-accent` text.
- Chips: `.chip` for tags.
- Progress bars: 6px track `--surface-3`, fill `--accent`.
- Status: small dot + text, `--hot` for live, `--accent` for active.
- Big numbers in Tektur. Only real figures: 45+ colleges, 6000+ young minds, 100+ events (others must be marked MOCK in code).

## The shell (already done — don't edit `src/components/shell/*`, `theme.css`, `globals.css`, `layout.tsx`, `routes.ts`, `content.ts`)
- The window is a **deep bezel**; the screen sits on it with a lime-outlined (dark) / ink-outlined (light) border. **Navigation between screens is by clicking the bezel edges** (left/right/top/bottom). There are NO navigation buttons/notches for that — never add "← GALLERY"-style buttons.
- The frame draws a **top-centre logo notch** (~300px wide, ~76px tall) hanging into the screen. Keep your top row's content left and right of it.
- Your page renders inside a flex column (padding `20px 24px 22px`, gap 14px) that is a size container: use `cqh`/`cqw` + `clamp()` so it fits from ~1100×650 to 1920×1080 windows without overlap or page scroll.
- `ScreenHeader` (eyebrow left + ThemeToggle right) is the top row for non-home screens: `<ScreenHeader eyebrow="02 / GALLERY" />`.

## Verify
`npx tsc --noEmit` and `npx eslint <your files>` must pass. Reason about BOTH themes for every colour you use. Final report under 120 words: files changed + anything unfinished.

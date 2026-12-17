InteractUp is India's largest youth network; the brand is loud, poster-like and hand-made. These rules name tokens from `tokens.json`; load `tokens.css`, then build screens from the components.

## Content fundamentals

- Voice: short, defiant, second-person-free statements. Real lines: "No permission. No limits." / "A generation that creates its own opportunities." / "Ideas. Innovation. Impact."
- Headlines are UPPERCASE Tektur (`display`, `display-xl`, `title`). The last line of a headline is `orange`.
- Numbers are proof: 45+ colleges, 6000+ young minds, 100+ events. Use only these figures; never invent others.
- Tags use `eyebrow`: "INDIA'S LARGEST YOUTH NETWORK", "IU // 2026". Section numbering is "01 /", "02 /", "03 /".
- No emoji.

## Visual foundations

- Colour: `ink` and `paper` carry everything; `lime` and `orange` are the only accents and always run at full saturation. Ink text on lime and on orange; white text on ink. Orange as text only at 24px or larger.
- Type: `display-xl`, `display`, `title`, `label` in Tektur for loud lines; `body`, `body-sm`, `eyebrow` in JetBrains Mono for reading and UI labels. Never set long copy in Tektur.
- Outlines: every container has a `border-heavy` (3px) `ink` outline; nav pills use `border-light`. Outlines stay even when depth is added.
- Depth: the page is two layers. The outer bezel is a darker plate (`bezel-light` to `bezel-mid` to `bezel-dark`, `shadow-plate`); the screen on top is `paper` and casts `shadow-screen` onto it. Cards use the hard offset `shadow-hard`, the diamond `shadow-hard-lg`; never a blurred card shadow.
- Radii: `radius-frame` for the bezel, `radius-screen` for the screen, `radius-card` for cards, `radius-pill` for controls.
- Spacing: screen padding `space-4` by `space-5`; gaps `space-3` between cards; bezel thickness `space-6`.
- Texture: a sparse grey grain (`grain` at opacity 0.5) lies over every screen. It is specks and smudges only, never a flat overlay, so colour stays bright.
- Layout: a framed screen with a logo notch top centre, nav pills left, the watch dial top right, stacked cards under the headline, KPI diamond lower right, and a dark footer strip. Side tabs on the stage lead to other screens.
- Motion: only a 0.25s height change when a card opens; none under reduced motion.

## Screens

- Home: headline, stacked cards (What it's about, Everything under a roof, Active comps, Work promos), KPI diamond, watch dial, footer strip.
- Gallery (left of Home): photo grid in black and white with tape.
- Immersion (right of Home): full-bleed hero reel with the watch dial and a play button.
- Misc (below Home): a list of links: Partners, Contact, FAQ, Press kit, Join the network.

## Iconography

- No icon set. Marks are hand-drawn `Doodles` in `ink` strokes (crown, bolt, asterisk, scribble) and `tape` strips; arrows are text glyphs in Tektur. Search is a 2px outline magnifier. No logo file exists: the wordmark "INTERACTUP®" is set in `display` and sits in `LogoNotch`.

## Components

FrameBezel, LogoNotch, NavPill (with side tabs), StackedCards, KpiDiamond, WatchDial, FooterStrip, Doodles, TextureLayer. Photos are placeholders that the person drops in; show them in black and white with an `ink` outline.

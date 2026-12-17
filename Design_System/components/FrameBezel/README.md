A two-layer frame: a darker bezel plate behind and a lighter screen on top, separated by cast shadow as well as the ink outline.

**Provide:** the screen's content as children. The page background is `stage`.

- Bezel: `border-heavy` ink outline, `radius-frame`, gradient `bezel-light` to `bezel-mid` to `bezel-dark` at 145deg, shadow `shadow-plate`. Four 3px diagonal ink lines in the corners give the picture-frame bevel.
- Screen: inset `space-6` (33px) from the bezel, `radius-screen`, `paper`, `shadow-screen`. Padding `space-4` by `space-5`.
- Do: keep the outline AND the shadow. Depth is added to the line, never replaces it.
- Do not: lighten the bezel above the screen, or give the screen no shadow; the screen must read as the raised layer.

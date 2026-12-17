An accordion of overlapping, slightly tilted cards where exactly one card is open at a time.

**Provide:** four items of number, title, body and fill (`lime`, `paper-raised`, `ink`, `orange`). The open card sits on top and shows its body; collapsed cards show only the title row.

- Each card: `border-heavy` ink, `radius-card`, `shadow-hard`, 24px side padding. Collapsed 66px, open 170px, overlap by 8px, tilt alternately -1, 1, -0.6, 0.8 degrees.
- Titles use `title` (Tektur 21px, uppercase); the open body uses `body`. Text on `ink` is `white`; on every other fill it is `ink`.
- The rail on the left shows the same four items as segments: the open one is `ink`, the rest `lime`, `radius-sm`, 2px ink outline.
- Do not open more than one card or give cards a blur shadow.

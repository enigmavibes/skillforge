---
name: color-palettes
description: Build functional color systems for interfaces - perceptually even OKLCH ramps, semantic color tokens, WCAG and APCA contrast, deliberate dark mode and color-blind-safe meaning. Use when creating or auditing a palette, defining color tokens for a design system, adding dark mode, fixing contrast failures, or choosing chart and status colors.
license: MIT
metadata:
  title: Color Palettes & Systems
  topic: color
  tags: color, palettes, oklch, design-tokens, contrast, dark-mode, accessibility
  version: 1.0.0
  author: enigmavibes
---

# Color Palettes & Systems

Turn a brand color (or a mood) into a complete, accessible color system: tonal ramps generated in a perceptual color space, semantic tokens that components consume, verified contrast for every text and UI pairing, a dark theme designed rather than inverted, and meaning that never depends on hue alone. Aim for a palette that is pleasant, predictable and maintainable by engineers.

## When to use

- Creating a palette from a brand color, logo or set of adjectives.
- Defining or refactoring color tokens for a design system or Tailwind/CSS theme.
- Adding or fixing dark mode.
- Audit findings about contrast, or colors that look different across screens.
- Choosing status colors (success, warning, danger, info) and data-visualization palettes.

## When not to use

- Overall visual direction and how much color to use → `frontend-design`.
- Token architecture beyond color (spacing, type, governance) → `design-systems`.
- Full accessibility audits → `web-accessibility`.

## Workflow

1. **Gather inputs:** brand color(s), product type, emotional direction, platforms, required themes (light, dark, high contrast), existing tokens.
2. **Pick hues:** 1 primary/accent, 1 neutral (slightly tinted toward the primary), 4 status hues (green, amber, red, blue), optional 1–2 secondary accents.
3. **Generate ramps** of 10–12 steps per hue in OKLCH with controlled lightness, tapering chroma near the extremes.
4. **Map semantic tokens** (surface, text, border, accent, status) to ramp steps for each theme.
5. **Verify contrast** for every foreground/background pair used, in each theme.
6. **Simulate color-vision deficiencies** and check that meaning survives in grayscale.
7. **Document** usage rules (when to use accent vs danger, max accent coverage) and ship tokens as code.

## Best practices

### Generating ramps

- **Work in OKLCH,** not HSL. HSL's "lightness" is not perceptual (yellow at 50 % looks far lighter than blue at 50 %); OKLCH gives even steps and predictable contrast. CSS supports `oklch()` natively.
- **Fix lightness per step across hues** (e.g., step 50 ≈ L 97 %, 100 ≈ 94 %, 200 ≈ 88 %, 300 ≈ 80 %, 400 ≈ 71 %, 500 ≈ 62 %, 600 ≈ 53 %, 700 ≈ 45 %, 800 ≈ 37 %, 900 ≈ 28 %, 950 ≈ 20 %) so the same step number gives similar contrast in every hue.
- **Taper chroma** at very light and very dark steps to stay in gamut; peak chroma around steps 400–600.
- **Shift hue slightly along the ramp** (warmer when lighter for yellows/oranges, cooler darker blues) for more natural results.
- **Tint neutrals** with 0.005–0.02 chroma of the brand hue — pure gray feels lifeless next to a saturated accent.
- **Provide sRGB fallbacks or gamut-map** if targeting older browsers; use P3 extra chroma only as progressive enhancement.

### Semantic tokens

- **Components never use raw ramp values.** Map: `--color-bg`, `--color-surface`, `--color-surface-raised`, `--color-text`, `--color-text-muted`, `--color-border`, `--color-accent`, `--color-accent-hover`, `--color-on-accent`, `--color-danger`, `--color-danger-surface`, `--color-focus-ring`, etc.
- **Name by role, not by appearance** (`--color-danger`, not `--red`), so themes can remap.
- **Pair each fill with its "on" color** (`--color-accent` + `--color-on-accent`) and test that pair.
- **Keep accent coverage low** (~5–10 % of the UI) so it keeps signaling interactivity.

### Contrast

- **WCAG 2.2 AA minimums:** 4.5:1 body text, 3:1 large text (≥24 px or ≥18.66 px bold), 3:1 for UI component boundaries, icons and focus indicators against adjacent colors.
- **Use APCA as a secondary perceptual check** (Lc ≈ 75+ for body, 60+ for large/medium text, 45+ for large headlines) especially in dark mode where WCAG 2 ratios can mislead — but keep WCAG 2 ratios for legal compliance.
- **Placeholder and disabled text** still need adequate contrast if they convey information; disabled controls are exempt but should be distinguishable.
- **Text on images** needs an overlay/scrim to guarantee contrast.

### Dark mode

- **Design it, don't invert it.** Background near L 15–20 %, not pure black; text near L 90–95 %, not pure white (reduces halation).
- **Elevation = lighter surfaces** in dark mode (raised cards a step lighter) because shadows are barely visible.
- **Lower chroma for large accent areas** and use lighter accent steps (e.g., 400 instead of 600) to keep contrast on dark backgrounds.
- **Re-verify every pair;** a token mapping that passes in light mode can fail in dark mode.
- **Respect `prefers-color-scheme`** and offer a manual toggle that persists.

### Color-vision safety and meaning

- **~8 % of men and ~0.5 % of women have a color-vision deficiency,** mostly red–green.
- **Never rely on hue alone:** pair status color with icon + text; use patterns or labels in charts; underline links in body text.
- **Differ in lightness, not only hue,** for colors that must be distinguished (e.g., success vs danger lines in a chart).
- **Chart palettes:** use tested categorical sets (Okabe–Ito, Tableau 10, Viridis/Cividis for sequential), limit to 6–8 categories, and label directly.
- **Simulate** protanopia, deuteranopia, tritanopia and grayscale (Chrome DevTools Rendering → Emulate vision deficiencies).

## Checklist

- [ ] Ramps generated in OKLCH with consistent lightness steps across hues.
- [ ] Neutrals tinted; one primary accent; four status hues.
- [ ] Components consume semantic tokens only; each fill has an "on" color.
- [ ] Every used text/background pair meets WCAG AA in every theme.
- [ ] UI boundaries, icons and focus rings meet 3:1.
- [ ] Dark theme designed with lighter elevated surfaces, no pure black/white.
- [ ] Meaning never conveyed by color alone; CVD simulation passes.
- [ ] Tokens shipped as code (CSS variables / JSON / Tailwind theme) with usage notes.

## Examples

### Before

```css
.btn { background: #7c3aed; color: #c4b5fd; }      /* 2.8:1, fails */
.error { color: red; }                              /* meaning by color only */
.dark body { filter: invert(1); }                   /* inverted images and shadows */
.card { background: #fff; border: 1px solid #eee; } /* border 1.2:1, invisible */
```

### After: primitives → semantic tokens → themes

```css
:root {
  /* primitives (brand hue 285) */
  --violet-50: oklch(97% 0.015 285);  --violet-100: oklch(94% 0.03 285);
  --violet-400: oklch(71% 0.15 285);  --violet-600: oklch(53% 0.21 285);
  --violet-700: oklch(45% 0.19 285);
  --gray-50: oklch(98% 0.004 285);    --gray-200: oklch(88% 0.008 285);
  --gray-400: oklch(71% 0.01 285);    --gray-600: oklch(53% 0.012 285);
  --gray-800: oklch(30% 0.012 285);   --gray-900: oklch(22% 0.012 285);
  --gray-950: oklch(17% 0.01 285);
  --red-600: oklch(55% 0.2 27);       --red-400: oklch(72% 0.15 27);

  /* semantic, light theme */
  --color-bg: var(--gray-50);
  --color-surface: white;
  --color-text: var(--gray-900);
  --color-text-muted: var(--gray-600);          /* ≈5.5:1 on bg */
  --color-border: var(--gray-400);              /* ≥3:1 for inputs */
  --color-accent: var(--violet-600);
  --color-on-accent: white;                     /* ≈6:1 */
  --color-danger: var(--red-600);
}
[data-theme="dark"] {
  --color-bg: var(--gray-950);
  --color-surface: var(--gray-900);
  --color-text: oklch(93% 0.006 285);
  --color-text-muted: var(--gray-400);
  --color-border: var(--gray-600);
  --color-accent: var(--violet-400);
  --color-on-accent: var(--gray-950);
  --color-danger: var(--red-400);
}
.btn-primary { background: var(--color-accent); color: var(--color-on-accent); }
.field-error { color: var(--color-danger); } /* always with an icon and message text */
```

### Contrast report format (illustrative values — always measure the real pairs)

| Pair | Light | Dark | Status |
|---|---|---|---|
| text on bg | 15.8:1 | 14.9:1 | ✅ |
| text-muted on surface | 5.6:1 | 6.1:1 | ✅ |
| on-accent on accent | 6.2:1 | 7.4:1 | ✅ |
| border on surface | 3.2:1 | 3.4:1 | ✅ |

## Anti-patterns

- ❌ Ramps by tweaking HSL lightness → ✅ OKLCH with fixed lightness steps.
- ❌ Components using `#7c3aed` directly → ✅ semantic tokens.
- ❌ Dark mode via `filter: invert()` or swapping black/white → ✅ a designed dark theme.
- ❌ Pure `#000` background with `#fff` text → ✅ near-black and off-white.
- ❌ Red/green only status → ✅ color + icon + text, different lightness.
- ❌ Accent used for headings, links, badges and decoration → ✅ accent reserved for action and focus.
- ❌ Checking contrast in light mode only → ✅ verify each theme.

## Output format

Deliver: the palette rationale (2–4 bullets), ramp tables per hue (step · OKLCH · hex), the semantic token map for each theme, a contrast table for all pairs used, and ready-to-paste CSS variables or JSON tokens. For audits: failing pairs with measured ratios and the replacement token.

## References

- WCAG 2.2 contrast criteria (1.4.3, 1.4.6, 1.4.11) and the APCA documentation
- CSS Color Module Level 4 (`oklch()`), Björn Ottosson's Oklab write-up
- Okabe & Ito color-universal-design palette; Viridis colormaps
- Material Design 3 color system; Radix Colors and Tailwind palettes as references

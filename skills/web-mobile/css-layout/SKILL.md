---
name: css-layout
description: Write modern, resilient CSS layouts with the right tool for each job - flexbox, grid, container queries, logical properties, fluid clamp() sizing, custom properties and cascade layers. Use when building or fixing a layout, making a component responsive, untangling specificity wars, or reviewing a stylesheet.
license: MIT
metadata:
  title: Modern CSS Layout
  topic: css
  tags: css, flexbox, grid, container-queries, responsive, cascade-layers, frontend
  version: 1.0.0
  author: enigmavibes
---

# Modern CSS Layout

Produce layouts that adapt to their content and container instead of a handful of device widths, with a cascade that stays predictable as the codebase grows. Prefer intrinsic sizing (`min()`, `max()`, `clamp()`, `fr`, `auto-fit`) over magic numbers, and the platform over utility hacks. Everything here is Baseline-supported in evergreen browsers as of 2026.

## When to use

- Building a page shell, card grid, form, sidebar, navbar or any component layout.
- A component must adapt to where it is placed (sidebar vs main column) → container queries.
- Fixing overflow, misalignment, unexpected wrapping or "it breaks at 820px" bugs.
- Setting up a stylesheet architecture: tokens, layers, resets, theming.
- Reviewing CSS or Tailwind for fragility.

## When not to use

- Choosing the visual style, palette or type direction → use `frontend-design`, `color-palettes` or `typography`.
- Contrast and focus visibility compliance → use `web-accessibility`.
- Render-blocking CSS and font loading as performance concerns → use `web-performance`.

## Workflow

1. **Identify the axis.** One-dimensional distribution (a row of buttons, a toolbar) → flexbox. Two-dimensional alignment (page shell, card grid, form with aligned labels) → grid.
2. **Start from content, not breakpoints.** Build the narrowest version first; let intrinsic sizing do the work; add a query only where the design actually breaks.
3. **Choose the query type.** Page-level structure → media queries. Component that lives in different containers → `container-type: inline-size` + `@container`.
4. **Use tokens.** Spacing, radii, colors, font sizes as custom properties; fluid values via `clamp()`.
5. **Organize the cascade** with `@layer reset, base, components, utilities;` so order, not specificity, decides.
6. **Verify.** Resize from 320 px to 1920 px, zoom to 200 %, switch to `dir="rtl"`, test long strings (German words, emails, URLs), empty states and 400 % reflow.

## Best practices

### Flexbox vs grid

- **Flexbox for content-driven rows**, where items size themselves: `display:flex; gap:…; flex-wrap:wrap`. Use `flex: 1 1 15rem` to make items wrap when narrower than 15rem.
- **Grid for layout-driven structure**, where the container defines tracks: `grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` is a breakpoint-free responsive card grid; `min(100%, …)` prevents overflow on tiny screens.
- **Use `gap`, never margins between siblings.** Margins leak and collapse; `gap` belongs to the container.
- **Name grid areas** for page shells (`grid-template-areas`) — readable and easy to rearrange per breakpoint.
- **Use `subgrid`** to align card titles, bodies and footers across a row of cards.
- **Add `min-width: 0` (or `minmax(0, 1fr)`)** to flex/grid children holding long text or code; the default `min-width:auto` causes overflow.

### Responsive and fluid

- **Fluid type and space with `clamp()`**: `font-size: clamp(1rem, 0.9rem + 0.5vw, 1.25rem)`. Always include a `rem` term so user zoom still scales text (WCAG 1.4.4).
- **Container queries for components.** `.card-list { container-type: inline-size }` then `@container (width > 40rem) { .card { grid-template-columns: 12rem 1fr } }`. Use container units (`cqi`) for sizes relative to the container.
- **Breakpoints in `em`/`rem`**, written as range syntax: `@media (width >= 48rem)`.
- **`dvh`/`svh` instead of `100vh`** on mobile so the URL bar does not cut content.
- **Respect preferences:** `prefers-reduced-motion`, `prefers-color-scheme`, `prefers-contrast`, `forced-colors`.

### Logical properties and internationalization

- **Write `margin-inline`, `padding-block`, `inset-inline-start`, `border-start-start-radius`** instead of left/right/top/bottom. Layouts flip correctly for RTL and vertical writing with zero extra code.
- **Use `text-align: start`**, not `left`.

### Custom properties and theming

- **Two tiers of tokens:** primitives (`--blue-600`) and semantic (`--color-accent`, `--space-m`). Components consume semantic tokens only.
- **Scope overrides** on a component or theme root (`[data-theme="dark"]`) instead of rewriting rules.
- **Register typed properties** with `@property` when they need animation or a guaranteed fallback.
- **Use `color-mix()` and relative color syntax** (`oklch(from var(--accent) calc(l - 0.1) c h)`) for hover/active shades instead of hand-picked hexes.

### Cascade control

- **Declare layer order once at the top:** `@layer reset, base, tokens, components, utilities, overrides;`. Unlayered styles beat all layers — keep third-party CSS in its own layer (`@import url(lib.css) layer(vendor)`).
- **Keep specificity flat.** One class per selector; use `:where()` to zero out specificity in base styles and `:is()` to group.
- **No `!important`** except inside the utilities layer or for accessibility overrides.
- **Native nesting** is fine, but nest at most 2–3 levels deep.
- **Use `:has()`** for parent/sibling-aware styling (`.field:has(input:invalid)`) instead of JavaScript class toggling.

## Checklist

- [ ] Flexbox for 1-D, grid for 2-D; spacing via `gap`.
- [ ] No horizontal scroll at 320 px; long words/URLs wrap (`overflow-wrap: anywhere` where needed).
- [ ] Components that move between containers use container queries.
- [ ] Fluid sizes use `clamp()` with a `rem` component; text still scales at 200 % zoom.
- [ ] Logical properties used; layout verified in RTL.
- [ ] Tokens via custom properties; no hard-coded colors in components.
- [ ] `@layer` order declared; no `!important` outside utilities; no ID selectors.
- [ ] `prefers-reduced-motion` respected for any animation.
- [ ] `100dvh` instead of `100vh` for full-height mobile views.

## Examples

### Before: breakpoint soup and fixed widths

```css
.cards { display: flex; flex-wrap: wrap; }
.card { width: 31%; margin-right: 2%; margin-bottom: 20px; }
@media (max-width: 900px) { .card { width: 48%; } }
@media (max-width: 600px) { .card { width: 100%; margin-right: 0; } }
.card .title { font-size: 22px; }
#sidebar .card .title { font-size: 18px !important; }
```

### After: intrinsic grid, container-aware card, layered cascade

```css
@layer reset, tokens, components, utilities;

@layer tokens {
  :root {
    --space-s: clamp(0.75rem, 0.7rem + 0.25vw, 1rem);
    --space-m: clamp(1rem, 0.9rem + 0.5vw, 1.5rem);
    --step-1: clamp(1.125rem, 1rem + 0.6vw, 1.5rem);
  }
}

@layer components {
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
    gap: var(--space-m);
    container-type: inline-size;
  }
  .card {
    display: grid;
    gap: var(--space-s);
    padding: var(--space-m);
    padding-inline-start: calc(var(--space-m) * 1.25);
  }
  .card__title { font-size: var(--step-1); }

  @container (width < 30rem) {
    .card__title { font-size: 1.125rem; }
  }
}
```

The sidebar override and three media queries disappear: the card adapts to whatever container it is in.

### Page shell with named areas

```css
.shell {
  display: grid;
  min-block-size: 100dvh;
  grid-template: "header" auto "main" 1fr "footer" auto / minmax(0, 1fr);
}
@media (width >= 64rem) {
  .shell { grid-template: "header header" auto "nav main" 1fr "footer footer" auto / 16rem minmax(0, 1fr); }
}
```

## Anti-patterns

- ❌ `width: 33.33%` + margins + `calc` fudge → ✅ `grid` with `fr` and `gap`.
- ❌ Device-named breakpoints (`iphone`, `ipad`) → ✅ content-driven breakpoints or container queries.
- ❌ `height: 100vh` on mobile → ✅ `min-block-size: 100dvh`.
- ❌ `font-size: 2vw` (breaks zoom) → ✅ `clamp(1rem, 0.8rem + 1vw, 1.5rem)`.
- ❌ Specificity escalation with IDs and `!important` → ✅ cascade layers and flat class selectors.
- ❌ `margin-left` on icons → ✅ `margin-inline-start` or `gap`.
- ❌ Absolute positioning to center things → ✅ `display:grid; place-items:center`.
- ❌ JavaScript resize listeners to restyle components → ✅ `@container`.

## Output format

When writing CSS: give the complete rules grouped by layer, the minimal HTML they assume, then bullets explaining the layout choice (flex vs grid, query type, tokens). When reviewing: list issues by impact (broken layout/overflow → accessibility → maintainability), each with the faulty rule and its replacement.

## References

- MDN Web Docs — CSS grid, flexbox, container queries, cascade layers
- web.dev "Learn CSS" course
- Every Layout (intrinsic layout primitives)
- Utopia fluid type and space calculator

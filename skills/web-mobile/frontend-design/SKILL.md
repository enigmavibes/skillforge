---
name: frontend-design
description: Build distinctive, polished, production-grade interfaces instead of generic templates - commit to a visual direction, then execute layout, type, color, spacing, motion and micro-details with intent. Use when creating a landing page, app UI, dashboard or component from scratch, redesigning something that looks bland or AI-generated, or polishing a UI before launch.
license: MIT
metadata:
  title: Frontend Design
  topic: ui-design
  tags: ui-design, frontend, visual-design, layout, motion, design-tokens, polish
  version: 1.0.0
  author: enigmavibes
---

# Frontend Design

Produce interfaces that look intentionally designed for this product and audience, not assembled from the default template every AI and starter kit produces (centered hero, purple-blue gradient, three feature cards, Inter everywhere). Choose a clear aesthetic direction, encode it as tokens, then sweat the details: rhythm, hierarchy, states, motion and real content. The result must also be accessible, responsive and fast — distinctive never excuses broken.

## When to use

- Building a new page, app screen, dashboard, marketing site or component library from a brief.
- Redesigning a UI that feels generic, cluttered or "AI-looking".
- Final polish pass before launch: spacing, alignment, states, motion, empty and error screens.
- Translating a brand (logo, adjectives, references) into a working UI.

## When not to use

- Pure layout mechanics in CSS → `css-layout`; component logic → `react`.
- Deep dives on one dimension → `typography`, `color-palettes`, `visual-hierarchy`.
- Building a reusable, governed system across teams → `design-systems`.

## Workflow

1. **Understand purpose and audience.** What must the user do or feel in the first 5 seconds? Who is it for (developers, luxury buyers, kids, enterprise admins)? What constraints exist (brand, framework, accessibility, performance)?
2. **Commit to one aesthetic direction** and write it in a sentence. Examples: "editorial — serif headlines, generous whitespace, black/off-white, one red accent"; "technical brutalist — monospace, visible grid lines, hard edges"; "soft tactile — rounded, warm neutrals, subtle depth"; "retro-futuristic — dark, neon accent, condensed display type". Bold maximalism and refined minimalism both work; timid middle ground does not.
3. **Define tokens before components:** type scale, spacing scale, color roles, radii, shadows/elevation, motion durations and easings.
4. **Lay out with a grid and real content.** Use realistic copy, data lengths and images; lorem ipsum hides hierarchy problems.
5. **Build the key components and every state:** hover, focus-visible, active, disabled, loading, empty, error, success.
6. **Add motion and details** sparingly, at moments that matter.
7. **Critique and iterate.** Squint test, grayscale test, 320 px and 1440 px, dark mode, keyboard navigation, contrast check. Remove one thing before adding another.

## Best practices

### Visual direction

- **Pick a signature element** — a distinctive type pairing, an unusual accent color, a layout device (asymmetric grid, oversized numbers, hand-drawn underline), a texture. One memorable idea executed consistently beats ten effects.
- **Avoid default-template tells:** the generic purple gradient, glassmorphism everywhere, emoji as icons, three identical feature cards with centered icons, every section centered, stock 3D blobs.
- **Choose typefaces with character for display** (e.g., a grotesk with quirks, a contemporary serif, a variable display face) and a highly legible face for text. Avoid defaulting to the same system/Inter stack unless the direction is deliberately neutral.
- **Let the content type drive the style:** data-dense tools favor calm neutrals and tight rhythm; marketing pages can afford drama.

### Layout and spacing

- **Use a spacing scale** (4 px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128) and nothing else. Larger gaps between groups than within groups.
- **Break symmetry deliberately:** asymmetric splits (7/5, 8/4), overlapping elements, offset images, a strong left alignment axis. Center only short, important statements.
- **Constrain text width** to 60–75 characters; let images and backgrounds go full-bleed.
- **Generous whitespace signals quality;** cramming is the main reason UIs look cheap.
- **Align everything to something.** Shared edges and baselines create calm; near-misses (3 px off) look like bugs.

### Color and depth

- **A restrained palette with one confident accent** used for primary actions and key highlights (≈10 % of the surface). Neutrals do most of the work — tint them slightly toward the accent hue instead of pure grays.
- **Build in OKLCH** for perceptually even ramps; define semantic roles (`--surface`, `--text-muted`, `--accent`, `--danger`).
- **Depth with purpose:** one shadow system (2–3 elevations), soft and layered; or flat with borders. Do not mix styles.
- **Dark mode is its own design:** raised surfaces get lighter, accents slightly desaturated, no pure black/white.

### Motion

- **Durations 150–300 ms for UI, up to 500 ms for large transitions;** ease-out for entering, ease-in for leaving; spring physics for direct manipulation.
- **Animate `transform` and `opacity` only** for smoothness.
- **One orchestrated moment** (e.g., staggered reveal of a hero on load) is more impressive than animating everything on scroll.
- **Respect `prefers-reduced-motion`** with a fade or instant alternative.

### Details that signal craft

- **Real states everywhere:** skeletons that match final layout, empty states with a next action, inline validation, optimistic updates.
- **Typographic finesse:** proper quotes and dashes, tabular numbers in tables (`font-variant-numeric: tabular-nums`), balanced headings (`text-wrap: balance`), no orphans in key lines (`text-wrap: pretty`).
- **Consistent iconography** from one set with one stroke width, optically aligned with text.
- **Focus styles designed, not removed.**
- **Favicon, page titles, social preview image, 404 page** — finished products have them.

## Checklist

- [ ] Aesthetic direction written in one sentence and visible in every screen.
- [ ] Tokens defined (type, spacing, color roles, radii, elevation, motion) and used exclusively.
- [ ] No default-template tells (generic gradient, identical centered cards, emoji icons).
- [ ] Spacing from the scale; grouping clear; text lines ≤75 characters.
- [ ] One accent color, used consistently for primary actions.
- [ ] All interactive states designed, including focus-visible and disabled.
- [ ] Loading, empty and error states designed with real content.
- [ ] Contrast meets WCAG AA; works at 320 px, 1440 px and in dark mode.
- [ ] Motion purposeful, transform/opacity only, reduced-motion respected.

## Examples

### Before: generic SaaS hero

```html
<section class="text-center py-20 bg-gradient-to-r from-purple-500 to-blue-500 text-white">
  <h1 class="text-5xl font-bold">The All-in-One Platform for Your Workflow 🚀</h1>
  <p class="mt-4">Boost productivity and streamline collaboration.</p>
  <button class="mt-8 rounded-full bg-white text-purple-600 px-6 py-3">Get Started</button>
</section>
```

### After: editorial direction for a time-tracking tool for freelancers

```html
<section class="hero">
  <p class="eyebrow">For freelancers who bill by the hour</p>
  <h1>Know where every <em>billable</em> minute went.</h1>
  <p class="lede">Track time from your menu bar, turn it into an invoice in two clicks.</p>
  <div class="actions">
    <a class="btn btn-primary" href="/signup">Start tracking free</a>
    <a class="link-arrow" href="/demo">Watch the 90-second demo</a>
  </div>
  <figure class="hero-shot"><img src="/app-timeline.avif" width="1200" height="760" alt="Weekly timeline with billable hours highlighted"></figure>
</section>
```

```css
:root {
  --font-display: "Fraunces", Georgia, serif;
  --font-text: "Geist", system-ui, sans-serif;
  --ink: oklch(22% 0.02 60); --paper: oklch(97% 0.012 85); --accent: oklch(58% 0.19 35);
  --space-6: 2rem; --space-8: 4rem;
}
.hero { display: grid; grid-template-columns: 7fr 5fr; gap: var(--space-6); padding-block: var(--space-8); background: var(--paper); color: var(--ink); }
.hero h1 { font: 600 clamp(2.5rem, 5vw + 1rem, 5rem)/1.02 var(--font-display); letter-spacing: -0.02em; text-wrap: balance; }
.hero em { font-style: italic; color: var(--accent); }
.hero-shot { grid-column: 2; grid-row: 1 / span 4; transform: rotate(-1.5deg); box-shadow: 0 1px 2px oklch(0% 0 0 / .08), 0 24px 48px -12px oklch(30% .05 60 / .25); }
@media (width < 56rem) { .hero { grid-template-columns: 1fr; } .hero-shot { grid-column: 1; grid-row: auto; } }
```

Why it works: specific audience and benefit, a warm editorial palette with one accent, serif display type with an italic highlight, asymmetric layout with a tilted product shot, real secondary action.

## Anti-patterns

- ❌ Hedged, generic aesthetic → ✅ one committed direction.
- ❌ Arbitrary spacing values (13 px, 22 px) → ✅ a spacing scale.
- ❌ Five accent colors → ✅ one accent, tinted neutrals.
- ❌ Animating everything on scroll → ✅ one orchestrated moment, subtle state transitions.
- ❌ Lorem ipsum and perfect data → ✅ real copy, long names, empty lists.
- ❌ Removing focus outlines for looks → ✅ designed focus rings.
- ❌ Mixing icon sets and shadow styles → ✅ one system each.

## Output format

State the chosen aesthetic direction in one or two sentences, list the tokens, then provide complete, runnable code (HTML/CSS, React + CSS/Tailwind as the project uses). Close with 3–5 bullets naming the deliberate design decisions and what to check (contrast, responsive, reduced motion). For critiques: ordered list of issues with the fix, biggest visual impact first.

## References

- Refactoring UI (Wathan & Schoger)
- Apple Human Interface Guidelines and Material Design 3 (for principles of states and motion)
- Butterick's Practical Typography
- web.dev "Learn Design" course

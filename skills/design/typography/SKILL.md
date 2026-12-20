---
name: typography
description: Set readable, expressive type for screens - modular type scales, line length and line height, font pairing, performant web font loading, typographic hierarchy and fine details. Use when choosing fonts, defining a type scale or tokens, fixing hard-to-read text, pairing typefaces, or reviewing typography in a design or codebase.
license: MIT
metadata:
  title: Typography for Interfaces
  topic: typography
  tags: typography, fonts, type-scale, readability, web-fonts, design-tokens, ui-design
  version: 1.0.0
  author: enigmavibes
---

# Typography for Interfaces

Most of any interface is text, so typography decides whether it is readable, trustworthy and recognizable. Produce type systems that read comfortably at every size, express the brand, load fast, and stay consistent through a small set of named tokens. Make every choice with a number: size, ratio, measure, leading, weight.

## When to use

- Choosing typefaces for a product, site, deck or document; pairing a display and a text face.
- Defining a type scale and typography tokens for a design system.
- Text feels cramped, hard to read, inconsistent or "default".
- Implementing web fonts and fighting layout shift or slow text rendering.
- Reviewing typography in a mockup, page or CSS.

## When not to use

- Overall page hierarchy and layout → `visual-hierarchy`.
- Palette and text color contrast → `color-palettes` (this skill only covers contrast for text sizing decisions).
- Words themselves → `ux-writing`.

## Workflow

1. **Define context:** content type (long-form reading, data-dense app, marketing), languages and scripts needed, platforms, brand adjectives, licensing budget.
2. **Choose the text face first** (where most reading happens), then a display face only if it adds character.
3. **Set the base:** body size, line height and measure for the primary reading context.
4. **Build the scale** with a ratio and fluid sizes; name the steps as tokens.
5. **Assign roles:** display, h1–h4, body, small, caption, label, code, numeric.
6. **Implement loading:** self-hosted WOFF2, subsets, `font-display`, metric-matched fallbacks.
7. **Test with real content** in all languages, at 320 px and wide screens, at 200 % zoom, in dark mode.

## Best practices

### Choosing and pairing

- **Pick for the job:** UI text needs large x-height, open apertures, distinct `Il1` and `0O`, and multiple weights (e.g., Inter, Geist, IBM Plex Sans, Source Sans 3, Atkinson Hyperlegible). Long reading tolerates serifs well (Source Serif 4, Literata, Newsreader).
- **Pair by contrast, not similarity:** a serif display with a sans text, or a geometric display with a humanist text. Two similar sans-serifs look like a mistake.
- **Limit to 2 families** (3 with a monospace for code) and 3–4 weights total. A variable font gives the full range in one file.
- **Check language coverage** (accents, Cyrillic, Greek, Vietnamese) and OpenType features (tabular figures, small caps, fractions) before committing.
- **Check the license** for web, app embedding and number of page views.

### Size and scale

- **Body text 16–18 px on web** (never below 16 px for inputs on iOS to avoid zoom), 14–15 px only for dense secondary UI.
- **Use a modular ratio:** 1.125–1.2 for dense apps, 1.25–1.333 for general sites, 1.414–1.618 for editorial/marketing. Fewer steps than you think: 6–8 tokens cover most products.
- **Fluid scale for large steps** with `clamp()` (e.g., h1 `clamp(2rem, 1.5rem + 2.5vw, 3.5rem)`), keeping small steps fixed; always include a `rem` term so zoom works.
- **Units in `rem`** so user font preferences are respected.

### Measure and leading

- **Line length 45–75 characters** (about 66 ideal) for body text; set `max-width: 65ch` on prose containers.
- **Line height 1.4–1.6 for body**, tighter for headings (1.05–1.25) since large text needs less leading; longer lines need more.
- **Paragraph spacing ≈ one line** (`margin-block: 1em`) instead of indents on screens.
- **Letter-spacing:** slightly negative on large display type (−0.01 to −0.03 em), slightly positive on all-caps labels (+0.04 to +0.08 em); leave body at 0.

### Hierarchy

- **Differentiate levels with size AND weight or color**, at a visible ratio. Headings close to the content they introduce (more space above than below).
- **Limit visible levels on one screen** to about three text styles plus labels.
- **Avoid all caps for more than a few words**, and never for body text.
- **Do not use italics or underline for emphasis in UI** where they could be mistaken for links; underline is for links.

### Details

- **Numerals:** `font-variant-numeric: tabular-nums` in tables, prices and timers; lining numerals in UI.
- **Wrapping:** `text-wrap: balance` for headings, `text-wrap: pretty` for paragraphs, `hyphens: auto` with a proper `lang` on narrow columns.
- **Proper characters:** curly quotes, apostrophes ’, en dash for ranges (9–17 h), em dash, ellipsis …, non-breaking spaces before units and French punctuation.
- **Left-align body text;** justified text without hyphenation creates rivers.
- **Avoid faux bold/italic** — load the real weights/styles or use the variable axis.

### Web font loading

- **Self-host WOFF2** (no third-party CSS request), subset to needed Unicode ranges, `unicode-range` per script.
- **Preload only the 1–2 fonts needed above the fold;** `font-display: swap` for headings/brand, `optional` for body if layout stability matters most.
- **Match fallback metrics** with `size-adjust`, `ascent-override`, `descent-override` (or framework tools such as `next/font`) to eliminate layout shift.
- **System font stacks** (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`) are a valid, zero-cost choice for apps.

## Checklist

- [ ] ≤2 families (+mono), ≤4 weights, licenses verified, language coverage checked.
- [ ] Body ≥16 px, line height 1.4–1.6, measure 45–75 characters.
- [ ] Scale based on one ratio, 6–8 named tokens, fluid for large sizes with a `rem` term.
- [ ] Headings tighter leading, slight negative tracking at large sizes.
- [ ] Tabular numbers in tables; proper quotes and dashes.
- [ ] Fonts self-hosted WOFF2, subset, ≤2 preloads, metric-matched fallbacks.
- [ ] Text contrast ≥4.5:1 (≥3:1 for ≥24 px).
- [ ] Verified at 200 % zoom, 320 px wide, and in every supported language.

## Examples

### Before

```css
body { font-family: "Montserrat"; font-size: 14px; line-height: 1.2; }
h1 { font-size: 30px; } h2 { font-size: 28px; } h3 { font-size: 26px; }  /* no real steps */
.article { width: 100%; }                                                 /* 140-char lines */
.price { font-weight: 800; letter-spacing: 2px; }
```

### After: 1.25 ratio, fluid display sizes, readable measure

```css
@font-face {
  font-family: "Source Serif 4"; src: url(/fonts/source-serif-4-var.woff2) format("woff2");
  font-weight: 200 900; font-display: swap; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+2000-206F;
}
@font-face { font-family: "Serif Fallback"; src: local("Georgia"); size-adjust: 104%; ascent-override: 92%; }

:root {
  --font-text: "Inter", system-ui, sans-serif;
  --font-display: "Source Serif 4", "Serif Fallback", Georgia, serif;
  --step--1: 0.875rem;
  --step-0: 1.0625rem;                                   /* 17px body */
  --step-1: 1.33rem;
  --step-2: clamp(1.5rem, 1.3rem + 0.9vw, 1.66rem);
  --step-3: clamp(1.75rem, 1.4rem + 1.6vw, 2.07rem);
  --step-4: clamp(2.1rem, 1.5rem + 3vw, 3.25rem);
}
body { font: 400 var(--step-0)/1.55 var(--font-text); }
h1 { font: 600 var(--step-4)/1.08 var(--font-display); letter-spacing: -0.02em; text-wrap: balance; }
h2 { font: 600 var(--step-3)/1.15 var(--font-display); margin-block: 2em 0.5em; }
.prose { max-width: 65ch; }
.prose p { text-wrap: pretty; }
.label { font-size: var(--step--1); font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }
td.num, .price { font-variant-numeric: tabular-nums; }
```

## Anti-patterns

- ❌ Body text 12–14 px on content pages → ✅ 16–18 px.
- ❌ Full-width paragraphs on desktop → ✅ `max-width: 65ch`.
- ❌ Heading sizes 26/28/30 px → ✅ a ratio with visible steps.
- ❌ Five font families, nine weights → ✅ two families, a variable font.
- ❌ Light (300) weight gray body text → ✅ 400 weight, ≥4.5:1 contrast.
- ❌ Google Fonts CSS link with many weights → ✅ self-hosted subset WOFF2.
- ❌ Letter-spaced lowercase body text → ✅ tracking only for caps and display.
- ❌ Straight quotes and hyphens for ranges → ✅ ’ “ ” and en dashes.

## Output format

Give the recommendation first: families with reasons, base size, ratio, measure and leading. Then a token table (Token · Size · Line height · Weight · Use) and ready-to-paste CSS (or design tool styles). For reviews: numbered issues with the current value, the recommended value and why.

## References

- Butterick's Practical Typography
- "The Elements of Typographic Style" (Robert Bringhurst)
- web.dev font best practices; MDN `@font-face` and `font-display`
- Utopia fluid type scale calculator
- WCAG 2.2 success criteria 1.4.4, 1.4.8 and 1.4.12

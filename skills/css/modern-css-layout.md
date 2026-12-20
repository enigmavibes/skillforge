---
name: Modern CSS Layout
slug: modern-css-layout
domain: css
description: Lay out pages with flexbox and grid confidently.
keywords: css, flexbox, grid, layout, responsive
models: all
version: 1.0.0
---

## When to use
Laying out any web page or component.

## Practices
- Flexbox for one dimension (rows/columns); Grid for two (page layouts).
- Use `gap` instead of margins between items.
- Mobile-first; add complexity at breakpoints with `min-width` queries.
- Prefer relative units (rem, %, fr, clamp()) over fixed px.
- Use CSS custom properties for theming.

## Pitfalls
- Absolute positioning for layout; magic-number margins; `!important` wars.

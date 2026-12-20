---
name: Accessible UI
slug: accessible-ui
domain: frontend
description: Build interfaces usable by everyone.
keywords: accessibility, a11y, frontend, wcag, aria
models: all
version: 1.0.0
---

## When to use
Building any user interface.

## Practices
- Use semantic HTML (`button`, `nav`, `label`) before reaching for ARIA.
- Everything works by keyboard; visible focus states; logical tab order.
- Contrast >= 4.5:1 for text; never rely on colour alone.
- Label inputs; give images meaningful `alt` (or empty if decorative).
- Respect `prefers-reduced-motion`.

## Pitfalls
- `div` with onClick instead of a real button.
- Placeholder text used as the only label.

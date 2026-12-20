---
name: visual-hierarchy
description: Structure screens and layouts so people see the right thing first - deliberate focal points, contrast in size, weight and color, proximity and alignment, whitespace and scanning patterns. Use when a design feels cluttered or flat, users miss the main action, critiquing a mockup or page, or laying out a dashboard, landing page or form.
license: MIT
metadata:
  title: Visual Hierarchy
  topic: visual-hierarchy
  tags: visual-hierarchy, layout, ui-design, gestalt, whitespace, composition, critique
  version: 1.0.0
  author: enigmavibes
---

# Visual Hierarchy

Make every screen answer three questions in order: what is this, what matters most, and what do I do next. Hierarchy is the deliberate ranking of elements by importance and the visual contrast that expresses that ranking. When everything is emphasized, nothing is — so the work is mostly de-emphasizing. Apply it to UI screens, landing pages, dashboards, slides, posters and documents.

## When to use

- A design "feels busy", "flat" or "off" and the user cannot say why.
- Users miss the primary action, scan past key information or misread the page.
- Laying out a new screen, landing page, dashboard, pricing table, form or slide.
- Running a design critique on a screenshot, mockup or live page.

## When not to use

- Choosing typefaces and scales in depth → `typography`; building palettes → `color-palettes`.
- Establishing a whole visual identity and code → `frontend-design`.
- Word choice on buttons and labels → `ux-writing`.

## Workflow

1. **State the goal of the screen** in one sentence and the one primary action (if any).
2. **Inventory and rank content.** List every element, then rank: Level 1 (one thing — the focal point), Level 2 (2–4 supporting items), Level 3 (everything else: metadata, secondary actions, legal). Delete or hide what does not earn a rank.
3. **Group related items** into clear chunks using proximity first, then common regions (cards, backgrounds) only if spacing is not enough.
4. **Assign contrast per level:** size, weight, color/value, position, and space. Use the fewest levers needed.
5. **Align to a grid** and pick a reading pattern (F-pattern for text-heavy, Z-pattern for sparse marketing pages, layered cake for scannable content).
6. **Test it:** squint/blur test, 5-second test ("what was this page about, what would you click?"), grayscale test, and a quick glance on a phone.
7. **Iterate by subtraction:** reduce Level 3 contrast before increasing Level 1.

## Best practices

### Focal point

- **Exactly one Level 1 element per view.** Two competing heroes split attention and slow decisions.
- **The primary action is visually unique:** filled, accent color, used once per view. Secondary actions are outlined or ghost; tertiary are text links.
- **Place the focal point where the eye lands:** top-left to center for LTR layouts, or at the intersection of the reading path. Large imagery pulls the eye; faces and gaze direction redirect it.

### Contrast levers

- **Size:** a clear step between levels — at least 1.25×–1.5× between heading tiers. Tiny differences (16 px vs 17 px) read as mistakes.
- **Weight:** often stronger than size in dense UIs; e.g., values bold, labels regular.
- **Color and value:** de-emphasize with lighter, lower-contrast text (but keep ≥4.5:1 for body text) rather than shrinking it. Reserve saturated color for meaning and action.
- **Position:** top and left get read first in LTR languages; the end of a list and the first item get more attention than the middle.
- **Whitespace:** an isolated element appears more important; surround the focal point with space.
- **Combine at most two levers per step** — bigger AND bolder AND colored AND boxed is shouting.

### Grouping and alignment (Gestalt)

- **Proximity over borders:** space within a group should be visibly smaller than space between groups (e.g., 8 px inside, 24–32 px between). Many boxes and dividers create noise.
- **Similarity signals sameness:** items that behave the same look the same; anything different must look different.
- **Common alignment axes:** few, strong left edges create order; center alignment only for short, isolated blocks.
- **Labels close to their values** — a label equidistant between two fields is ambiguous.

### Scanning patterns

- **F-pattern for text-heavy pages:** front-load headings and the first words of each line with the information-carrying words.
- **Z-pattern for sparse pages:** logo → nav, then diagonal to headline/visual, then CTA bottom-right of the fold.
- **Layer-cake for docs and settings:** strong, descriptive subheads so people can scan headings only.
- **Dashboards:** most important KPI top-left, larger; trends and details below; avoid twelve equally loud tiles.

### Density and whitespace

- **Whitespace is structure, not waste.** Increase space between sections before adding dividers.
- **Match density to the task:** data tools can be dense if rhythm is consistent; marketing pages need breathing room.
- **Use a spacing scale** (4/8 based) so relationships are consistent and intentional.

## Checklist

- [ ] One clear focal point per view; it matches the screen's goal.
- [ ] Exactly one primary action styled as primary.
- [ ] Three or fewer visible hierarchy levels for text.
- [ ] Groups defined by spacing; inter-group spacing clearly larger than intra-group.
- [ ] Elements aligned to a small number of axes on a grid.
- [ ] Secondary information de-emphasized via value/weight, still readable (≥4.5:1).
- [ ] Squint and 5-second tests pass: people name the purpose and the next action.
- [ ] Works on mobile where the focal point stays above the fold.

## Examples

### Before: pricing card where everything shouts

- Plan name 24 px bold blue, price 24 px bold black, "Most popular" badge red, 8 feature bullets bold, two buttons ("Start trial" and "Contact sales") both filled, border + shadow + background tint.
- Result: the eye bounces; users cannot tell the price from the name or which button to press.

### After

| Element | Level | Treatment |
|---|---|---|
| Price "€29 / month" | 1 | 48 px semibold, neutral ink, ample space above/below |
| Plan name "Team" | 2 | 16 px semibold, uppercase tracking +4 %, muted accent |
| "Start 14-day trial" | 2 | Filled accent button, full width |
| Features (5 max) | 3 | 15 px regular, muted ink, check icons in muted accent |
| "Contact sales" | 3 | Text link below the button |
| "Most popular" | 2 | Small pill on the recommended card only |

Spacing: 8 px between feature rows, 24 px between price block, features and actions. Border only, no shadow; the recommended plan gets the accent border.

### Critique format

1. **Goal:** "Get visitors to start a trial." Focal point today: the hero illustration (wrong).
2. **Issue:** headline and illustration compete; CTA is gray. **Fix:** shrink illustration to 40 % width, make the CTA the only accent-colored element.
3. **Issue:** four nav items in bold. **Fix:** regular weight, muted ink.

## Anti-patterns

- ❌ Making everything bold or colorful → ✅ emphasize one thing, mute the rest.
- ❌ Two primary buttons side by side → ✅ one primary, one secondary/link.
- ❌ Boxes and dividers around every group → ✅ spacing as the main grouping tool.
- ❌ Centering everything on long pages → ✅ strong left alignment with centered moments.
- ❌ De-emphasizing with tiny gray text that fails contrast → ✅ smaller step in value, still ≥4.5:1.
- ❌ Equal-size dashboard tiles → ✅ size and position by importance.
- ❌ Adding emphasis to fix hierarchy → ✅ remove emphasis elsewhere first.

## Output format

For critiques: state the screen goal and the current focal point, then a numbered list of issues ordered by impact, each with Observation → Why it hurts → Concrete fix (with values: sizes, weights, spacing). For new layouts: a ranked content inventory (Level 1/2/3), the grid and reading pattern, and a spec table of treatments per element.

## References

- Gestalt principles of perception (proximity, similarity, common region, continuity)
- Nielsen Norman Group research on F-pattern and layer-cake scanning
- Refactoring UI (Wathan & Schoger)
- "Universal Principles of Design" (Lidwell, Holden, Butler)

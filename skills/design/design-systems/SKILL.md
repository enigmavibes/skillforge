---
name: design-systems
description: Build, document and govern design systems that teams actually adopt - layered design tokens, accessible components with clear variants and states, usage documentation, contribution and versioning rules, and adoption metrics. Use when starting a design system, auditing UI inconsistency, defining tokens or component APIs, writing component docs, or planning governance.
license: MIT
metadata:
  title: Design Systems
  topic: design-systems
  tags: design-systems, design-tokens, components, documentation, governance, figma, storybook
  version: 1.0.0
  author: enigmavibes
---

# Design Systems

A design system is a product whose users are designers and engineers: shared tokens, components, patterns and guidelines, plus the process that keeps them current. Help the user build one that is small enough to maintain, strict where consistency matters, flexible where products differ, and measured by adoption rather than component count.

## When to use

- Starting a design system or consolidating several UI kits.
- Auditing a product with inconsistent buttons, colors, spacing or patterns.
- Defining design tokens and their pipeline from Figma to code.
- Designing a component API (props, variants, slots, states) or writing its documentation.
- Setting up contribution, versioning, release and deprecation processes.

## When not to use

- Picking the palette or type itself → `color-palettes`, `typography`.
- One-off page design → `frontend-design`.
- Implementing a single React component → `react` (then align with this skill's API conventions).

## Workflow

1. **Audit the current UI.** Screenshot inventory of every button, input, color, font size and spacing value in production; count variants (it is common to find 30+ grays and 15 button styles). This becomes the business case.
2. **Define scope and consumers:** which products, platforms (web, iOS, Android), frameworks, and teams; who owns the system (dedicated team, federated, or hybrid).
3. **Build the foundation tokens:** color, typography, spacing, radius, elevation, motion, breakpoints, z-index.
4. **Prioritize components by usage and pain:** start with the 10–15 most used (button, link, input, select, checkbox, radio, switch, dialog, toast, tabs, card, table, tooltip, icon).
5. **Design each component with all states and variants**, accessibility included, in design tool and code at the same time.
6. **Document** usage, anatomy, props, do/don't, accessibility and content guidelines.
7. **Release** as versioned packages with changelog; migrate one product as a pilot.
8. **Govern and measure:** contribution model, office hours, adoption tracking, regular deprecations.

## Best practices

### Tokens

- **Three tiers:** primitive (`color.blue.600`, `space.4`), semantic (`color.action.primary`, `color.text.muted`, `space.inset.m`), and component tokens only when a component truly needs its own knob (`button.padding.x`).
- **Components consume semantic tokens**, never primitives — this is what makes theming and dark mode possible.
- **Single source of truth in a neutral format** (W3C Design Tokens format JSON, Tokens Studio, or Figma variables exported), transformed by Style Dictionary or similar into CSS variables, Tailwind config, Swift and Kotlin.
- **Name by purpose and use a consistent grammar:** `category.property.variant.state` (e.g., `color.background.danger.hover`).
- **Limit scales:** ~10 spacing steps, ~8 type sizes, 3–4 radii, 3 elevations, 3–4 motion durations.

### Component API design

- **Variants for intent, props for content.** `<Button variant="primary|secondary|ghost|danger" size="sm|md|lg">` — a small, closed set of options. Avoid boolean explosions (`isPrimary`, `isLarge`, `isRed`).
- **Composition over configuration:** slots/children (`<Card><Card.Header/>…`) instead of 20 props.
- **Every component has defined states:** default, hover, focus-visible, active/pressed, disabled, loading, error/invalid, selected where relevant, plus empty/overflow behavior.
- **Accessibility built in:** semantic element, keyboard behavior per APG, focus management, labels required by the API (e.g., `IconButton` requires `label`).
- **Headless + styled layers** (e.g., Radix/React Aria primitives under your styles) save years of accessibility work.
- **Escape hatches are explicit** (`className`, `asChild`) and their use is tracked.

### Documentation

- **One page per component:** when to use / when not to use, anatomy, variants with live examples, states, props table (generated from types), accessibility notes (keyboard, screen reader), content guidelines, do/don't pairs, related components.
- **Living docs** in Storybook/Zeroheight/Supernova/Docusaurus with code that runs; visual regression tests (Chromatic, Playwright screenshots) on every story.
- **Patterns, not just components:** forms, empty states, error handling, navigation, data tables, onboarding.
- **Changelog written for consumers** — what changed, why, migration steps, codemods when possible.

### Governance and versioning

- **Semantic versioning;** breaking changes only in majors, announced with migration guides and a deprecation period (e.g., one minor with warnings).
- **Contribution model:** propose → review in design critique and API review → build with system team support → document → release. Provide an RFC template.
- **Decide what is "core" vs "product-specific":** a component goes into the system when at least 2–3 products need it.
- **Design and code parity:** a component is "done" only when it exists in the design library and the code package with the same name, variants and states.
- **A clear owner and SLA** for bugs and requests; office hours and a public roadmap.

### Adoption

- **Measure:** percentage of UI built with system components (code scanning tools, Figma library analytics), number of detached instances, hard-coded values (lint rules: no raw hex, no arbitrary spacing).
- **Make the right thing the easy thing:** templates, codemods, lint rules (stylelint/ESLint plugins), starter kits.
- **Celebrate and support pilot teams;** treat their feedback as product research.

## Checklist

- [ ] UI audit done; inconsistencies counted to justify scope.
- [ ] Token tiers (primitive → semantic → component) defined and exported to all platforms.
- [ ] Components consume semantic tokens only; no hard-coded values.
- [ ] Each component: variants, all states, keyboard and screen reader behavior specified.
- [ ] Design library and code package aligned in names and variants.
- [ ] Docs per component with usage, do/don't, props, accessibility and content notes.
- [ ] Visual regression and accessibility tests in CI.
- [ ] Semver releases, changelog, deprecation policy, contribution process.
- [ ] Adoption metrics tracked and reviewed quarterly.

## Examples

### Before: component with boolean explosion and hard-coded values

```tsx
<Button primary large rounded red icon="trash" noPadding style={{ background: '#e11d48', marginLeft: 13 }}>
  Delete
</Button>
```

### After: tokens + intent-based API

```json
{
  "color": {
    "red": { "600": { "$type": "color", "$value": "oklch(55% 0.2 27)" } },
    "action": { "danger": { "$type": "color", "$value": "{color.red.600}" } }
  },
  "space": { "3": { "$type": "dimension", "$value": "0.75rem" } }
}
```

```tsx
type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  startIcon?: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

<Button variant="danger" startIcon={<TrashIcon />}>Delete project</Button>
```

### Component doc outline: Dialog

1. **Use for** blocking decisions or short focused tasks. **Don't use for** non-critical info (use Toast) or long forms (use a page).
2. **Anatomy:** title (required), body, actions (max 2 + close).
3. **Variants:** default, destructive confirmation.
4. **Behavior:** focus moves to the first focusable element, Esc closes, focus returns to trigger, background inert.
5. **Content:** title states the action ("Delete project?"), primary button repeats the verb ("Delete").
6. **Do/Don't** examples; **Props** table; **Related:** Sheet, Popover, Toast.

## Anti-patterns

- ❌ Starting with 60 components in Figma before any code → ✅ 10–15 high-usage components in design and code together.
- ❌ Primitives used directly in components → ✅ semantic tokens.
- ❌ Boolean prop soup → ✅ closed variant sets and composition.
- ❌ Docs that are screenshots only → ✅ live examples, usage rules, accessibility notes.
- ❌ System team as gatekeepers saying "no" → ✅ clear contribution path and support.
- ❌ Breaking changes in minor versions → ✅ semver, deprecation warnings, codemods.
- ❌ Measuring success by component count → ✅ measure adoption and consistency.

## Output format

For new systems: a phased plan (audit → foundations → core components → docs → governance) with deliverables, then the token structure and initial component list with priorities. For component work: API (props/variants table), states matrix, accessibility behavior, and the documentation page outline. For audits: counted inconsistencies, top consolidation opportunities and a migration path.

## References

- W3C Design Tokens Community Group format specification
- "Atomic Design" (Brad Frost); "Design Systems" (Alla Kholmatova)
- Material Design 3, Apple HIG, IBM Carbon, Shopify Polaris, GOV.UK Design System as reference systems
- Style Dictionary, Storybook and Radix/React Aria documentation

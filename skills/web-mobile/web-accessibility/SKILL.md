---
name: web-accessibility
description: Build and audit web interfaces to WCAG 2.2 AA - semantic HTML, full keyboard support, visible focus, contrast, accessible forms, correct ARIA, and testing with axe and real screen readers. Use when building UI components, reviewing a page or PR for accessibility, fixing audit findings, or preparing for an EAA/ADA compliance check.
license: MIT
metadata:
  title: Web Accessibility (WCAG 2.2)
  topic: accessibility
  tags: accessibility, a11y, wcag, aria, screen-readers, keyboard, forms
  version: 1.0.0
  author: enigmavibes
---

# Web Accessibility (WCAG 2.2)

Make interfaces usable by people who navigate with a keyboard, screen reader, switch, voice control, magnification or high-contrast mode. Target WCAG 2.2 level AA (the legal baseline behind the European Accessibility Act, Section 508 and most ADA settlements). Native HTML first, ARIA only to fill real gaps, and verify with both automated tools and a human run-through — automation catches only about a third of issues.

## When to use

- Building or reviewing any interactive component: menus, dialogs, tabs, comboboxes, carousels, forms, data tables.
- Auditing a page or flow and producing prioritized fixes.
- Fixing findings from axe, Lighthouse, WAVE or an external audit.
- Writing accessibility acceptance criteria for a story.

## When not to use

- Choosing a palette (use this skill only to verify contrast) → `color-palettes`.
- Writing the words in labels and errors → `ux-writing` (then check them here).
- Native iOS/Android accessibility APIs beyond touch targets and conventions → `mobile-app-ux`.

## Workflow

1. **Scope the audit.** List key user journeys (sign up, search, checkout) and the components they use; audit journeys, not random pages.
2. **Run automated checks.** axe DevTools or `@axe-core/playwright` in CI, Lighthouse for a quick overview. Fix every violation they report — they are cheap.
3. **Keyboard pass.** Unplug the mouse: Tab, Shift+Tab, Enter, Space, Esc, arrow keys. Everything reachable, operable, visible focus, logical order, no traps.
4. **Screen reader pass.** NVDA + Firefox/Chrome on Windows, VoiceOver + Safari on macOS/iOS, TalkBack on Android. Check names, roles, states, headings list, landmarks, live announcements.
5. **Visual pass.** 200 % zoom and 400 % reflow at 320 CSS px, text spacing override, Windows High Contrast (`forced-colors`), contrast measurements, reduced motion.
6. **Report and fix** by severity: blockers (cannot complete task) → serious → moderate, each mapped to a WCAG success criterion.

## Best practices

### Semantics and structure

- **Use the native element.** `<button>` for actions, `<a href>` for navigation, `<input type="checkbox">`, `<select>`, `<dialog>`, `<details>`. A `div` with `onClick` has no role, no focus and no keyboard handling.
- **One `<h1>` per page and no skipped heading levels**; screen reader users navigate by headings more than anything else.
- **Landmarks:** `<header>`, `<nav aria-label="Main">`, `<main>`, `<footer>`; add a "Skip to main content" link as the first focusable element.
- **Set `lang` on `<html>`** and on passages in other languages.
- **Meaningful page `<title>`** that changes on SPA route transitions, and move focus to the new page's `<h1>` or announce the route change.

### Keyboard and focus

- **Every interactive element reachable with Tab** in visual order; never use positive `tabindex`.
- **Visible focus indicator** with ≥3:1 contrast against adjacent colors; use `:focus-visible { outline: 2px solid; outline-offset: 2px }`. Never `outline: none` without a replacement.
- **Focus not obscured (2.4.11):** sticky headers/cookie banners must not cover the focused element — use `scroll-padding-top`.
- **Dialogs:** use `<dialog>` with `showModal()` (gives focus trap and inert background), move focus inside on open, return it to the trigger on close, close on Esc.
- **Composite widgets** (tabs, menus, listbox, grid) use roving `tabindex` and arrow keys per the ARIA Authoring Practices Guide.
- **Dragging must have a single-pointer alternative (2.5.7)**, e.g. move-up/down buttons for sortable lists.

### Perceivable

- **Text contrast ≥4.5:1** (≥3:1 for 24 px+ or 18.66 px bold+); UI components and meaningful graphics ≥3:1.
- **Never rely on color alone** — pair red error with an icon and text; underline links in body text.
- **Alt text describes purpose:** informative image → concise description; decorative → `alt=""`; functional (icon button) → the action ("Search").
- **Captions for video, transcripts for audio**; no autoplay with sound.
- **Reflow at 320 px wide without 2-D scrolling** (1.4.10) and survive text spacing overrides (1.4.12).
- **Respect `prefers-reduced-motion`**; nothing flashes more than 3 times per second.

### Forms

- **Every input has a programmatic label** (`<label for>`), placeholder is not a label.
- **Group related controls** with `<fieldset>` + `<legend>` (radio groups, address blocks).
- **Errors:** describe the problem and the fix in text, link it with `aria-describedby`, set `aria-invalid="true"`, and on submit move focus to an error summary listing links to each field.
- **Use `autocomplete` tokens** (`email`, `given-name`, `one-time-code`) — required by 1.3.5 and great for everyone.
- **Accessible authentication (3.3.8):** allow paste and password managers; no cognitive puzzles without an alternative.
- **Redundant entry (3.3.7):** don't make users retype information already given in the same flow.

### ARIA rules

- **First rule of ARIA: don't use ARIA if a native element exists.** No ARIA beats bad ARIA — pages with ARIA average more errors than those without.
- **Every custom widget needs name, role, state:** `aria-expanded` on disclosure buttons, `aria-pressed` on toggles, `aria-selected` on tabs, `aria-current="page"` on the active nav link.
- **Never put `aria-hidden="true"` on focusable content.**
- **Live regions for async updates:** a container with `role="status"` (polite) present in the DOM before the message is injected; `role="alert"` only for urgent errors.
- **Icon-only buttons** need `aria-label` or visually hidden text; hide the SVG with `aria-hidden="true"`.

### Pointer and touch

- **Target size ≥24×24 CSS px (2.5.8 AA)**; aim for 44×44 on touch UIs.
- **Activate on up-event** so users can slide off to cancel; no essential hover-only content.

## Checklist

- [ ] axe reports zero violations on key pages; check runs in CI.
- [ ] Full journey completable by keyboard only, with visible, unobscured focus.
- [ ] Headings form a logical outline; landmarks and skip link present.
- [ ] All images have appropriate alt; icon buttons have accessible names.
- [ ] Text ≥4.5:1, UI components and focus rings ≥3:1; no color-only meaning.
- [ ] Every input labeled; errors in text, linked, and focus moves to summary.
- [ ] Dialogs trap focus, close on Esc, restore focus.
- [ ] Dynamic updates announced via live regions; SPA route changes announced.
- [ ] Works at 400 % zoom / 320 px, in forced-colors and with reduced motion.
- [ ] Tested with at least one screen reader + browser pairing.

## Examples

### Before: inaccessible "button" and form field

```html
<div class="btn" onclick="save()"><svg>…</svg></div>
<input placeholder="Email">
<span class="error" style="color:red">Invalid</span>
```

### After

```html
<button type="button" onclick="save()">
  <svg aria-hidden="true" focusable="false">…</svg>
  <span class="visually-hidden">Save draft</span>
</button>

<label for="email">Email address</label>
<input id="email" type="email" autocomplete="email"
       aria-invalid="true" aria-describedby="email-err">
<p id="email-err" class="error">
  <svg aria-hidden="true">…</svg> Enter an email like name@example.com
</p>
```

### Disclosure pattern

```html
<button aria-expanded="false" aria-controls="faq-1">Shipping costs</button>
<div id="faq-1" hidden>…</div>
<!-- JS toggles hidden and aria-expanded together -->
```

### Automated check in Playwright

```ts
import AxeBuilder from '@axe-core/playwright';
test('checkout has no a11y violations', async ({ page }) => {
  await page.goto('/checkout');
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag22aa']).analyze();
  expect(violations).toEqual([]);
});
```

## Anti-patterns

- ❌ `<div onclick>` / `<span role="button">` → ✅ `<button>`.
- ❌ `outline: none` globally → ✅ custom `:focus-visible` style ≥3:1.
- ❌ Placeholder as label → ✅ visible `<label>`.
- ❌ `alt="image"` or filename alt → ✅ purpose-based alt or `alt=""` if decorative.
- ❌ Accessibility overlay widgets as the fix → ✅ fix the source; overlays do not deliver compliance.
- ❌ `role="menu"` for site navigation → ✅ `<nav>` with a list of links.
- ❌ `tabindex="5"` → ✅ DOM order matching visual order.
- ❌ Toasts that vanish in 3 s with the only copy of an error → ✅ persistent inline error + polite announcement.

## Output format

For audits: a table of findings with columns Severity · Location · Problem · WCAG SC · Fix (with code), ordered blockers first, followed by a short "what passed" list and next steps. For component work: the accessible markup and behavior (keys supported, ARIA states), then a test note on how to verify with keyboard and screen reader.

## References

- W3C WCAG 2.2 and "Understanding WCAG 2.2"
- WAI-ARIA Authoring Practices Guide (APG)
- Deque axe-core rules
- WebAIM Million report and contrast checker
- European Accessibility Act / EN 301 549

---
name: web-performance
description: Diagnose and improve real-user web performance - Core Web Vitals (LCP, INP, CLS), image and font strategy, JavaScript budgets, caching and CDN setup, measured with both RUM field data and lab tools. Use when a site feels slow, Core Web Vitals fail in Search Console, setting performance budgets, or reviewing a change for performance impact.
license: MIT
metadata:
  title: Web Performance & Core Web Vitals
  topic: performance
  tags: performance, core-web-vitals, lcp, inp, cls, caching, lighthouse
  version: 1.0.0
  author: enigmavibes
---

# Web Performance & Core Web Vitals

Make pages fast for real users on real devices — a mid-range Android phone on a 4G connection, not a developer laptop on fiber. Work from field data, find the single biggest bottleneck per metric, fix it, and lock in the gain with budgets in CI. Targets at the 75th percentile of page loads: **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1**.

## When to use

- Search Console or CrUX reports "Poor" or "Needs improvement" Core Web Vitals.
- A page or SPA feels slow to load, janky to scroll or laggy on click.
- Setting performance budgets or adding performance checks to CI.
- Choosing image formats, font loading, rendering strategy (SSR/SSG/CSR) or caching headers.
- Reviewing a PR that adds dependencies, third-party scripts or large assets.

## When not to use

- Backend latency or database tuning beyond TTFB symptoms → use a backend/database skill.
- React-specific re-render work inside a component → `react`.
- Layout correctness → `css-layout`.

## Workflow

1. **Get field data first.** CrUX (PageSpeed Insights, Search Console), or your RUM (`web-vitals` library sending to analytics, or a RUM vendor). Segment by page template, device and country. The p75 mobile number is what matters.
2. **Pick the worst metric on the highest-traffic template.** Don't optimize everything at once.
3. **Reproduce in the lab.** Chrome DevTools Performance panel with 4× CPU throttling and "Fast 4G", WebPageTest on a Moto G-class device, Lighthouse for hints. Use the `web-vitals` attribution build to know which element/interaction is responsible.
4. **Break the metric into its parts** (see below) and fix the largest part.
5. **Ship and confirm in the field** — CrUX takes 28 days to fully reflect; your RUM shows it in days.
6. **Prevent regressions:** budgets in Lighthouse CI / bundle size checks, RUM alerts.

## Best practices

### LCP (largest contentful paint)

- **Decompose LCP:** TTFB → resource load delay → resource load time → element render delay. Fix the biggest slice.
- **TTFB ≤ 0.8 s:** CDN caching of HTML (static/ISR or edge cache with `stale-while-revalidate`), avoid redirect chains, 103 Early Hints where available.
- **Make the LCP image discoverable in HTML:** a real `<img src>` (not CSS background, not JS-injected), `fetchpriority="high"`, never `loading="lazy"` on it; preload it if it is set in CSS.
- **Serve right-sized modern images:** AVIF/WebP with `srcset` + `sizes`; hero images typically ≤150 KB on mobile.
- **Remove render-blocking resources:** inline critical CSS (<14 KB), defer non-critical JS, avoid client-side rendering for above-the-fold content.

### INP (interaction to next paint)

- **Decompose INP:** input delay (main thread busy) → processing time (your handlers) → presentation delay (rendering).
- **Break up long tasks (>50 ms):** yield with `scheduler.yield()` (fallback `setTimeout(0)`), chunk work, move heavy computation to Web Workers.
- **Give immediate visual feedback, defer the rest:** update the UI first, then do analytics/network work after the next paint.
- **Reduce hydration cost:** server components/islands, partial or progressive hydration, less JS overall.
- **Audit third parties** (tag managers, chat widgets, A/B tools) — often the largest source of main-thread blocking. Load them after interaction or with Partytown-style off-main-thread approaches when appropriate.
- **Keep DOM size reasonable** (<1 500 nodes ideal) and avoid layout thrashing (read then write).

### CLS (cumulative layout shift)

- **Reserve space** for images/videos/iframes (`width`/`height` attributes or `aspect-ratio`), ads and embeds (min-height containers).
- **Never insert content above existing content** except in response to user input; use transforms for animations.
- **Fonts:** match fallback metrics with `size-adjust`/`ascent-override` (or framework font tooling) to avoid shifts on swap.
- **Enable the back/forward cache** (no `unload` handlers, no `Cache-Control: no-store` on HTML unless required) — instant back navigations.

### Images and fonts

- **Responsive images with correct `sizes`** — the most common waste is a 2400 px image in a 400 px slot.
- **Lazy-load below-the-fold images** natively (`loading="lazy"`, `decoding="async"`).
- **Fonts:** self-host WOFF2, subset to used characters, ≤2–3 families/weights (or one variable font), `font-display: swap` (or `optional` for body text), preload only the 1–2 critical files.

### JavaScript budgets

- **Budget compressed JS for initial load:** ~150–170 KB for a content site's critical path on mobile; every KB of JS costs parse/compile/execute time, unlike images.
- **Code-split by route and interaction;** lazy-load heavy widgets (maps, editors, charts).
- **Audit dependencies** (`npx vite-bundle-visualizer`, `source-map-explorer`); replace heavy libraries (moment → date-fns/Temporal, lodash → native).
- **Ship modern syntax** to modern browsers; drop legacy polyfills.

### Caching and delivery

- **Hashed static assets:** `Cache-Control: public, max-age=31536000, immutable`.
- **HTML:** short TTL or `no-cache` with ETag, plus CDN `stale-while-revalidate`.
- **HTTP/2 or HTTP/3, Brotli compression**, `preconnect` to the 1–2 critical third-party origins only.
- **Speculation Rules API** to prerender likely next pages (`"eagerness": "moderate"`) for near-instant navigations.

## Checklist

- [ ] Field data (CrUX/RUM) reviewed per template at p75 mobile.
- [ ] LCP element identified; image discoverable, `fetchpriority="high"`, not lazy, right-sized AVIF/WebP.
- [ ] TTFB ≤0.8 s via CDN/HTML caching.
- [ ] No long tasks >200 ms during key interactions; third-party scripts audited.
- [ ] All media have dimensions/aspect-ratio; no late-injected content above the fold.
- [ ] Fonts self-hosted, subset, WOFF2, ≤2 preloads, metric-matched fallback.
- [ ] Initial JS within budget; heavy components lazy-loaded.
- [ ] Immutable caching for hashed assets; bfcache eligible.
- [ ] Budgets enforced in CI and RUM alerts set.

## Examples

### Before: slow hero

```html
<link rel="stylesheet" href="https://fonts.example.com/css?family=Brand:300,400,500,600,700">
<script src="/bundle.js"></script>                     <!-- 900 KB, blocking -->
<div class="hero" style="background-image:url(hero.jpg)"></div> <!-- 1.8 MB JPEG -->
<img src="product.jpg" loading="lazy">                 <!-- above the fold, no size -->
```

### After

```html
<link rel="preload" href="/fonts/brand-var.woff2" as="font" type="font/woff2" crossorigin>
<style>/* inlined critical CSS */</style>
<script type="module" src="/app.js" defer></script>    <!-- 140 KB gz, split per route -->

<img src="/img/hero-800.avif"
     srcset="/img/hero-480.avif 480w, /img/hero-800.avif 800w, /img/hero-1600.avif 1600w"
     sizes="100vw" width="1600" height="900"
     fetchpriority="high" alt="Trail runners at sunrise">
<img src="/img/product-400.webp" width="400" height="400" alt="Trail shoe, side view">
```

### Breaking up a long task (INP)

```js
button.addEventListener('click', async () => {
  showSpinner();                       // paint feedback first
  await scheduler.yield?.() ?? new Promise(r => setTimeout(r, 0));
  const result = filterLargeList(items); // or post to a Web Worker
  render(result);
  queueMicrotask(() => analytics.track('filter'));
});
```

### Field measurement

```js
import { onLCP, onINP, onCLS } from 'web-vitals/attribution';
const send = (m) => navigator.sendBeacon('/rum', JSON.stringify({ name: m.name, value: m.value, attribution: m.attribution, page: location.pathname }));
onLCP(send); onINP(send); onCLS(send);
```

## Anti-patterns

- ❌ Optimizing for a Lighthouse score on a desktop → ✅ p75 field data on mobile.
- ❌ `loading="lazy"` on the hero image → ✅ eager + `fetchpriority="high"`.
- ❌ Hero as CSS background or JS-rendered → ✅ `<img>` in server HTML.
- ❌ Preloading ten resources → ✅ preload only the LCP image and 1–2 fonts.
- ❌ Ten font weights from a third-party CDN → ✅ one self-hosted variable WOFF2.
- ❌ Adding a tag manager with 20 tags "because marketing" → ✅ third-party budget and review.
- ❌ Images without dimensions → ✅ `width`/`height` or `aspect-ratio`.
- ❌ One-time optimization sprint → ✅ budgets in CI + RUM alerts.

## Output format

Start with a diagnosis table (Metric · p75 now · Target · Main cause · Fix · Expected gain), ordered by impact. Then give concrete code/config changes for the top 3 fixes and how to verify each (lab steps and the field metric to watch). For PR reviews: list performance risks with estimated cost (KB, ms) and a cheaper alternative.

## References

- web.dev Core Web Vitals guides (LCP, INP, CLS optimization)
- Chrome UX Report (CrUX) and the `web-vitals` library
- Chrome DevTools Performance panel documentation
- WebPageTest; Lighthouse CI
- HTTP Caching (RFC 9111) and MDN Cache-Control

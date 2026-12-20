---
name: mobile-app-ux
description: Design and review mobile app experiences that feel native and survive real-world conditions - thumb-friendly touch targets, offline and slow networks, interruptions, iOS and Android conventions, light onboarding and well-timed permission prompts. Use when designing or reviewing an iOS, Android, React Native or Flutter app screen or flow.
license: MIT
metadata:
  title: Mobile App UX
  topic: mobile
  tags: mobile, ux, ios, android, offline, onboarding, permissions
  version: 1.0.0
  author: enigmavibes
---

# Mobile App UX

Design mobile experiences for how phones are really used: one hand, a few seconds of attention, patchy connectivity, constant interruptions and users who expect the app to behave like the rest of their platform. Each recommendation should make a task faster, more forgiving or more native — not just prettier.

## When to use

- Designing or reviewing screens and flows for iOS, Android, React Native, Flutter or a mobile PWA.
- Planning onboarding, sign-up, permission requests or push notification strategy.
- Making an app work offline or on slow networks (sync, optimistic UI, retries).
- Adapting a web or desktop product to mobile.
- Diagnosing poor store reviews, drop-off in the first session or low permission opt-in rates.

## When not to use

- Responsive website layouts → `css-layout`; detailed WCAG audits → `web-accessibility`.
- Words on buttons, errors and empty states → `ux-writing`.
- Visual identity and polish → `frontend-design`, `typography`, `color-palettes`.

## Workflow

1. **Define the context of use.** Who, where (commuting, at a counter, in the field), how long a session lasts, connectivity, one- or two-handed, platform split.
2. **Identify the top 3 tasks** and make each reachable in ≤3 taps from launch.
3. **Pick platform-appropriate navigation:** tab bar (3–5 top-level destinations) on both platforms; follow Human Interface Guidelines on iOS and Material 3 on Android for back behavior, sheets and system controls.
4. **Design every state:** loading, empty, error, offline, partial data, permission denied, logged out.
5. **Plan interruptions:** calls, app switching, process death, rotation, low battery mode, OS dark mode and dynamic type changes.
6. **Prototype on a real device** and test with 5 users per round; time the core task and watch where thumbs stretch.
7. **Instrument:** time to first value, task completion, crash-free sessions, opt-in rates.

## Best practices

### Touch and ergonomics

- **Touch targets ≥44×44 pt (iOS) / 48×48 dp (Android)** with ≥8 dp spacing; small icons get a larger invisible hit area.
- **Put primary actions in the thumb zone** (bottom third): bottom tab bars, bottom sheets, sticky bottom CTAs. Avoid critical actions in top corners.
- **Gestures are accelerators, never the only way.** Swipe-to-delete must also be available via an explicit control; gestures are invisible to most users.
- **Respect system gestures:** don't hijack edge swipes (iOS back, Android predictive back) or the home indicator area; honor safe areas.
- **Feedback within 100 ms:** pressed states, haptics for meaningful confirmations (not every tap).

### Network and offline

- **Assume the network is slow, flaky or absent.** Test on "Slow 3G"/Network Link Conditioner and in airplane mode.
- **Cache-first reads:** show last known data instantly with a subtle "updated 5 min ago", refresh in the background.
- **Optimistic writes with a queue:** apply locally, sync later, retry with exponential backoff, show unsynced state clearly, resolve conflicts deliberately (last-write-wins only when harmless).
- **Never lose user input:** persist drafts locally as the user types.
- **Skeletons over spinners** for content loads; show progress for uploads; allow cancel.
- **Be frugal with data and battery:** compress images, paginate, batch background work (WorkManager/BGTaskScheduler).

### Interruptions and lifecycle

- **Restore state after process death:** scroll position, form inputs, navigation stack, half-finished checkout.
- **Idempotent submits** so a lost response followed by a retry doesn't double-charge.
- **Deep links land in context** (the exact item), handling logged-out and missing-content cases.
- **Support rotation, split screen and foldables** or lock orientation intentionally.

### Platform conventions

- **Use native components and patterns** for pickers, date selection, share sheets, alerts, back navigation; users already know them.
- **Typography scales with Dynamic Type / font scale** up to at least 200 %; layouts must not truncate key text.
- **Dark mode and high contrast** supported via semantic system colors.
- **Screen readers:** label every icon button for VoiceOver/TalkBack and group related elements.
- **Keyboard:** right `keyboardType`/`inputType` (email, number, phone), `textContentType`/autofill hints for one-time codes and passwords, return key moves to next field, the field stays visible above the keyboard.

### Onboarding

- **Deliver value before asking for anything.** Let people browse before sign-up when possible; defer account creation to the moment it is needed (saving, purchasing).
- **Skip the carousel.** Three swipeable tutorial screens are mostly skipped; use contextual tips at first use instead.
- **Sign-in options:** passkeys, Sign in with Apple/Google, magic links; avoid password creation on mobile.
- **Progressive profiling:** ask for preferences only when they change what the user sees.

### Permissions and notifications

- **Ask in context, at the moment of need**, after the user taps a feature that requires it (camera on "Scan receipt").
- **Use a pre-permission explanation screen** describing the benefit, then trigger the system prompt; you get one shot on iOS and Android 11+ auto-denies after two refusals.
- **Degrade gracefully when denied:** show what is unavailable and a link to Settings; never block the whole app.
- **Push notifications are a privilege:** ask after the user has seen value, let them choose categories, never send marketing without consent, respect quiet hours.
- **Request the least precise permission** (approximate location, photo picker instead of full library access).

## Checklist

- [ ] Top tasks reachable in ≤3 taps; primary actions in the thumb zone.
- [ ] All touch targets ≥44 pt / 48 dp.
- [ ] Loading, empty, error, offline and denied-permission states designed.
- [ ] Works in airplane mode with cached data; input never lost; writes queue and sync.
- [ ] State restored after backgrounding and process death.
- [ ] Platform navigation and back behavior respected on both OSes.
- [ ] Dynamic Type/font scaling to 200 %, dark mode, screen reader labels verified.
- [ ] Permissions requested in context with an explanation and a graceful denial path.
- [ ] Onboarding shows value before sign-up; no mandatory tutorial carousel.

## Examples

### Before: permission and sign-up wall on first launch

1. Launch → 4-screen tutorial carousel.
2. Mandatory account creation with password rules.
3. System prompts for notifications, location and contacts in a row.
4. Home screen with a spinner while data loads; airplane mode shows "Error -1009".

### After

1. Launch → home with sample/nearby content immediately (cached from last session or a lightweight default).
2. User taps "Find stores near me" → explanation sheet ("We use your approximate location to show stores within 5 km") → system prompt for approximate location. If denied: city search field instead.
3. User saves a favorite → "Sign in with Apple / Google / email link" sheet; the favorite is kept and synced after sign-in.
4. After the second order, offer order-status notifications with a toggle per category.
5. Offline: banner "You're offline — showing saved results", actions queued with a pending badge.

### Review finding format

| Severity | Screen | Issue | Fix |
|---|---|---|---|
| High | Checkout | "Pay" button in top-right nav bar, 32 pt | Sticky full-width bottom button, 52 pt high |
| High | Feed | Pull-to-refresh failure shows blank screen | Keep cached items, inline retry banner |
| Medium | Settings | Custom back arrow ignores Android predictive back | Use platform navigation component |

## Anti-patterns

- ❌ Asking for every permission at launch → ✅ contextual requests with a pre-prompt.
- ❌ Forced sign-up before any value → ✅ guest mode, deferred account creation.
- ❌ Hamburger menu hiding main destinations → ✅ bottom tab bar with 3–5 items.
- ❌ Full-screen spinner and "Network error" → ✅ cached content, skeletons, specific retry.
- ❌ Identical iOS design on Android (or vice versa) → ✅ shared brand, platform-native behaviors.
- ❌ Gesture-only actions → ✅ visible controls with gestures as shortcuts.
- ❌ Fixed font sizes → ✅ Dynamic Type / sp units with layouts that grow.
- ❌ Notification spam for re-engagement → ✅ user-chosen, valuable, rate-limited notifications.

## Output format

For design work: the flow as numbered steps per screen, with the states each screen handles and platform notes (iOS vs Android). For reviews: a severity-ordered table (Severity · Screen · Issue · Fix), followed by the 3 changes with the biggest impact on task completion.

## References

- Apple Human Interface Guidelines
- Material Design 3 and Android app quality guidelines
- Nielsen Norman Group mobile UX research
- WCAG 2.2 (applied to mobile) and Apple/Google accessibility guides

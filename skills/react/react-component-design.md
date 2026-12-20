---
name: React Component Design
slug: react-component-design
domain: react
description: Build predictable, performant React UIs.
keywords: react, hooks, components, state
models: all
version: 1.0.0
---

## Practices
- Keep components small and pure; lift state only as high as needed.
- Derive state instead of duplicating it; keep a single source of truth.
- List every dependency in hooks; memoize only measured hotspots.
- Co-locate state with the component that uses it; prefer composition over props drilling.

## Pitfalls
- useEffect for things that aren't side effects; stale closures; unstable keys in lists.

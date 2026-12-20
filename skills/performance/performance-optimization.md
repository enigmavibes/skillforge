---
name: Performance Optimization
slug: performance-optimization
domain: performance
description: Speed up code by measuring, not guessing.
keywords: performance, optimization, profiling, latency
models: all
version: 1.0.0
---

## When to use
Something is too slow.

## Method
- Measure first: profile to find the real hotspot (don't guess).
- Fix the biggest cost: usually algorithmic (O(n²)→O(n)) or I/O, not micro-ops.
- Reduce work: cache, batch, paginate, lazy-load, avoid N+1 queries.
- Re-measure after each change; keep a benchmark.

## Pitfalls
- Micro-optimizing a path that isn't the bottleneck.
- Caching without an invalidation story.

---
name: Caching Strategy
slug: caching-strategy
domain: caching
description: Cache for speed without serving stale lies.
keywords: cache, caching, performance, ttl, invalidation
models: all
version: 1.0.0
---

## Practices
- Cache the expensive and frequently-read; set a TTL that matches tolerance for staleness.
- Pick a pattern deliberately: cache-aside, write-through, or write-behind.
- Key carefully (include version/locale); plan invalidation up front.
- Use layered caches (browser → CDN → app → db) with clear ownership.

## Pitfalls
- Cache stampede on expiry; no invalidation plan; caching user-specific data under a shared key.

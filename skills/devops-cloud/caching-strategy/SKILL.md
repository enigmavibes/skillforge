---
name: caching-strategy
description: Design caching that makes systems faster and cheaper without serving wrong data — choosing what and where to cache, cache-aside vs write-through, TTLs and invalidation, stampede protection, and correct HTTP Cache-Control/ETag headers for browsers and CDNs. Use when adding Redis or a CDN, fixing slow endpoints or stale data, or reviewing cache headers and invalidation logic.
license: MIT
metadata:
  title: Caching Strategy
  topic: caching
  tags: caching, redis, cdn, http-caching, performance, backend, scalability
  version: 1.0.0
  author: enigmavibes
---

# Caching Strategy

Cache deliberately: measure first, pick the layer closest to the consumer that is still correct, define how stale data may be and how it gets invalidated, and protect the origin from stampedes. A cache that silently serves wrong data or leaks one user's response to another is worse than no cache.

## When to use

- An endpoint or query is slow or expensive and is read far more than it changes.
- Adding Redis/Memcached, a CDN, or HTTP caching to an app.
- Users see stale or inconsistent data; cache hit ratio is low; origin collapses on cache expiry.
- Reviewing `Cache-Control`, `ETag`, `Vary` headers or CDN configuration.

## When not to use

- The query itself is badly written or unindexed — fix that first (caching hides it until the cache is cold).
- Broader service decomposition questions → use `microservices`.
- Measuring latency and hit ratios over time → pair with `observability`.

## Workflow

1. **Measure.** Find the hot paths: request rate, p95/p99 latency, origin cost, read/write ratio, data size. Caching pays off with high read:write ratios (≥ 10:1) and repeated keys.
2. **Decide staleness tolerance per data type.** Seconds? Minutes? Never (balances, permissions, inventory at checkout)?
3. **Choose the layer:** browser → CDN/edge → reverse proxy → application (in-process) → distributed cache (Redis/Valkey) → database buffer/materialized views.
4. **Choose the pattern:** cache-aside (default), read-through, write-through, write-behind, refresh-ahead.
5. **Design keys, TTLs and invalidation** (versioned keys, event-driven deletes, TTL as safety net).
6. **Protect the origin:** request coalescing, locks or probabilistic early refresh, jittered TTLs, stale-while-revalidate.
7. **Plan failure:** cache down → degrade gracefully with timeouts, never fail the request because the cache is unavailable (unless it is the system of record).
8. **Monitor:** hit ratio, latency, evictions, memory, key count, origin load after deploy.

## Best practices

### What and where

- **Cache computed or remote results, not everything.** Good candidates: rendered fragments, aggregated queries, third-party API responses, config/feature flags, session lookups.
- **Closest correct layer wins.** Static assets → browser + CDN with long TTL. Public pages → CDN with short TTL + revalidation. Per-user data → application cache keyed by user, never a shared CDN.
- **In-process caches** (LRU, e.g., Caffeine, `lru-cache`) are fastest but per-instance and inconsistent across replicas — use for small, rarely changing data with short TTLs.
- **Distributed caches** (Redis/Valkey, Memcached) share across instances; budget ~1 ms per round trip and batch with `MGET`/pipelines.

### Patterns

- **Cache-aside (lazy loading):** read cache → miss → read DB → set with TTL. Simple, resilient; first request after expiry is slow.
- **Write-through:** write DB and cache together; fresh reads, more write latency.
- **Write-behind:** write cache, flush to DB asynchronously — only when you accept possible data loss.
- **Refresh-ahead:** refresh hot keys before expiry to avoid cold misses.
- **On write, delete the key rather than updating it** — avoids races where an older value overwrites a newer one.

### Keys, TTLs and invalidation

- **Namespaced, versioned keys:** `v3:product:{id}:locale:{fr}`. Bump the version on schema change instead of flushing everything.
- **Always set a TTL** — it bounds staleness when invalidation misses. Add ±10–20% jitter so keys don't expire together.
- **Invalidate on change events** (after DB commit, via outbox/CDC or pub/sub), and use tag-based purges on CDNs (surrogate keys / cache tags).
- **Include every input that changes the output in the key** (user, locale, currency, feature flags, permissions); missing one causes data leaks.
- **Cache negative results briefly** (e.g., 30–60 s for "not found") to stop repeated misses from hammering the DB.

### Stampede protection

- **Single-flight / request coalescing:** one request recomputes, others wait or get stale data.
- **Locks with short expiry** (`SET key:lock 1 NX PX 5000`) around recomputation.
- **Stale-while-revalidate:** serve the expired value while refreshing in the background (HTTP and app level).
- **Probabilistic early expiration** for very hot keys.

### HTTP caching

- **Fingerprinted static assets** (`app.3f9a1c.js`): `Cache-Control: public, max-age=31536000, immutable`.
- **HTML and API responses that change:** `Cache-Control: no-cache` + `ETag`/`Last-Modified` → cheap `304 Not Modified` revalidation.
- **Shared caches only:** `s-maxage=60, stale-while-revalidate=300, stale-if-error=86400` lets the CDN cache while browsers revalidate.
- **Personalized responses:** `Cache-Control: private` (browser only) or `no-store` for sensitive data (banking, health, tokens). Never let a CDN cache responses that depend on cookies or `Authorization` unless the key includes them.
- **`Vary` carefully:** `Vary: Accept-Encoding` is fine; `Vary: Cookie` or `User-Agent` destroys hit ratio — normalize at the edge instead.

### Operations

- **Set memory limits and eviction policy** (`maxmemory` + `allkeys-lru` or `allkeys-lfu` for pure caches).
- **Watch hit ratio** (target depends on workload, often > 90% for hot read paths) and evictions; a dropping hit ratio after deploy usually means a key change.
- **Timeouts of ~50–100 ms** on cache calls with a fallback to origin; circuit-break if the cache is down.
- **Avoid huge values** (> 100 KB) and hot keys; split or replicate.

## Checklist

- [ ] Hot paths measured; read:write ratio justifies caching.
- [ ] Staleness tolerance defined per data type; never-cache data identified.
- [ ] Layer chosen per data type; per-user data never in shared caches.
- [ ] Keys include every output-affecting input and a version prefix.
- [ ] Every entry has a TTL with jitter; invalidation on writes (delete, not update).
- [ ] Stampede protection on hot or expensive keys.
- [ ] HTTP headers correct: immutable assets, revalidated HTML/API, private/no-store for sensitive data.
- [ ] Cache failure degrades gracefully with timeouts.
- [ ] Hit ratio, evictions, memory and origin load monitored.

## Examples

### Cache-aside with stampede protection (TypeScript, Redis)

```ts
async function getProduct(id: string): Promise<Product> {
  const key = `v3:product:${id}`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const lock = await redis.set(`${key}:lock`, '1', { NX: true, PX: 5000 });
  if (!lock) {                       // someone else is rebuilding
    await sleep(50);
    const retry = await redis.get(key);
    if (retry) return JSON.parse(retry);
  }
  try {
    const product = await db.products.findById(id);
    const ttl = 600 + Math.floor(Math.random() * 120); // 10–12 min with jitter
    await redis.set(key, JSON.stringify(product), { EX: ttl });
    return product;
  } finally {
    if (lock) await redis.del(`${key}:lock`);
  }
}

async function updateProduct(id: string, patch: Partial<Product>) {
  await db.products.update(id, patch);       // commit first
  await redis.del(`v3:product:${id}`);        // then invalidate
}
```

### HTTP headers: before → after

```text
Before: every response   Cache-Control: max-age=3600
  → logged-in dashboards cached by the CDN and shown to other users.

After:
  /assets/app.3f9a1c.js  Cache-Control: public, max-age=31536000, immutable
  /products/42 (HTML)    Cache-Control: public, s-maxage=60, stale-while-revalidate=300
                         ETag: "p42-v17"
  /api/me                Cache-Control: private, no-cache
  /api/payments/*        Cache-Control: no-store
```

## Anti-patterns

- ❌ Caching to hide a missing index → ✅ fix the query, then cache if still needed.
- ❌ Entries without TTL → ✅ TTL everywhere as a safety net, plus explicit invalidation.
- ❌ Updating the cache on write (race-prone) → ✅ delete after commit, repopulate on read.
- ❌ Shared CDN caching of authenticated responses → ✅ `private`/`no-store` or keyed by identity.
- ❌ All keys expiring at the same second → ✅ jittered TTLs and stale-while-revalidate.
- ❌ App errors when Redis is down → ✅ timeouts and fallback to origin.
- ❌ `KEYS *` or `FLUSHALL` in production → ✅ `SCAN`, versioned namespaces, targeted deletes.

## Output format

Start with a short table: data type → layer → pattern → TTL/staleness → invalidation trigger. Then code or header configuration for the chosen approach, then the failure behavior and the metrics to watch. When reviewing, list findings by severity (data leak/correctness → stampede/availability → efficiency), each with the fix.

## References

- RFC 9111 (HTTP Caching) and RFC 5861 (stale-while-revalidate, stale-if-error)
- MDN Web Docs: HTTP caching
- Redis/Valkey documentation (eviction policies, client-side caching)
- AWS Whitepaper: Database Caching Strategies Using Redis

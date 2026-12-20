---
name: performance-optimization
description: Make software measurably faster — define a performance budget, measure before changing anything, profile to find the real bottleneck, prefer algorithmic and I/O wins (N+1 queries, batching, indexes, caching) over micro-tweaks, and prove gains with reliable benchmarks. Use when something is slow, latency or cost is too high, a page loads slowly, or before and after optimizing code.
license: MIT
metadata:
  title: Performance Optimization
  topic: performance
  tags: performance, profiling, benchmarking, caching, latency, n-plus-one, optimization
  version: 1.0.0
  author: enigmavibes
---

# Performance Optimization

Performance work without measurement is guessing, and guesses are usually wrong about where time goes. Start from a user-facing target, measure the current state, profile to find the one bottleneck that dominates, fix it with the biggest lever available (do less work, do it less often, do it closer), and verify with numbers. Stop when the target is met — every optimization costs readability.

## When to use

- An endpoint, page, job, query or function is too slow or too expensive.
- Latency percentiles (p95/p99) or resource usage regressed after a change.
- Setting performance budgets or SLOs for a service or front-end.
- Writing or reviewing benchmarks; comparing two implementations.
- Before scaling hardware — to check whether the software is the problem.

## When not to use

- The code is incorrect, not slow → use `systematic-debugging`.
- Choosing an algorithm for a well-defined problem → use `algorithmic-problem-solving`.
- Scaling architecture (sharding, replication, CDNs at system level) → use `system-design`.
- Parallelizing work safely → combine with `concurrency`.

## Workflow

1. **Define the target.** "p95 of `GET /orders` < 200 ms at 500 rps", "LCP < 2.5 s on mid-range mobile", "nightly job < 30 min". No target, no finish line.
2. **Measure the baseline in realistic conditions:** production-like data volume, warm and cold caches, real network. Record percentiles, not averages.
3. **Locate the bottleneck top-down.** Tracing/APM to find the slow span → profiler on that component → line-level detail. Check the USE metrics (utilization, saturation, errors) of CPU, memory, disk, network, DB.
4. **Form a hypothesis with an expected gain.** "Batching the 120 item queries into 1 should cut ~300 ms."
5. **Apply the biggest lever first:** eliminate work → better algorithm/data structure → fewer round-trips (batch, join, cache) → parallelize → micro-optimize.
6. **Re-measure under the same conditions.** Keep the change only if the gain is significant and outside the noise.
7. **Lock it in:** add a benchmark or performance test in CI, a dashboard and an alert on the budget.

## Best practices

### Measuring

- **Use percentiles (p50, p95, p99) and throughput,** not averages — averages hide tail latency that users feel.
- **Measure in production-like environments.** A query on 1,000 dev rows says nothing about 50M production rows.
- **Repeat runs and report variance.** Use proper harnesses: JMH (Java), BenchmarkDotNet (.NET), `pytest-benchmark`/`pyperf` (Python), `go test -bench` with `benchstat`, Criterion (Rust), `hyperfine` (CLIs), `tinybench`/`mitata` (JS).
- **Beware benchmark traps:** JIT warm-up, dead-code elimination, caches warm from the previous run, CPU frequency scaling, noisy neighbours.
- **Load test realistically** with k6, Gatling, Locust or wrk2 — use open-model (constant arrival rate) to avoid coordinated omission.

### Profiling tools by stack

- **CPU sampling profilers / flame graphs:** `py-spy`, Scalene (Python); `pprof` (Go); async-profiler, JFR (JVM); `perf` + flame graphs (Linux, native); `node --cpu-prof`, Clinic.js (Node); dotnet-trace (.NET).
- **Memory:** heap snapshots (Chrome DevTools, `memray`, `pprof` heap, Eclipse MAT); watch allocation rates and GC pauses.
- **Database:** `EXPLAIN (ANALYZE, BUFFERS)` in Postgres, `EXPLAIN ANALYZE` in MySQL, `pg_stat_statements`, slow query logs.
- **Distributed:** OpenTelemetry traces to see which span dominates a request.
- **Front-end:** Lighthouse, WebPageTest, Chrome Performance panel, real-user monitoring of Core Web Vitals (LCP, INP, CLS).

### The big levers (in order)

- **Do less work:** remove unused computations, fields and features from the hot path; paginate; select only needed columns; lazy-load.
- **Fix the algorithm:** O(n²) nested lookups → hash maps; repeated sorting → keep sorted; linear scans → indexes.
- **Cut round-trips — N+1 is the most common backend bug:** 1 query for a list + 1 per item. Fix with joins, `IN (...)` batching, ORM eager loading (`select_related`/`prefetch_related`, `include`, `JOIN FETCH`), or DataLoader in GraphQL.
- **Index for the query:** composite indexes matching `WHERE` + `ORDER BY`; check the plan uses them; avoid functions on indexed columns.
- **Batch and stream:** bulk inserts (`COPY`, multi-row `INSERT`), streaming large results instead of loading all in memory.
- **Cache at the right layer:** HTTP caching headers/CDN → application cache (Redis, in-memory LRU) → query cache. Define TTL, invalidation and stampede protection (request coalescing, jittered TTLs) before adding a cache.
- **Go async or parallel** for independent I/O (fan out 5 API calls concurrently instead of sequentially), bounded.
- **Micro-optimize last,** only in profiled hot loops: avoid allocations, reuse buffers, choose efficient serialization.

### Front-end specifics

- **Ship less JavaScript:** code-split by route, tree-shake, drop heavy dependencies; budget e.g. < 170 KB compressed JS on the critical path.
- **Optimize the LCP element:** preload it, serve modern formats (AVIF/WebP), correct `sizes`, no lazy-loading above the fold.
- **Keep INP < 200 ms:** break long tasks (> 50 ms), defer non-critical work, avoid layout thrashing.
- **Reserve space** for images and embeds to keep CLS < 0.1.

### Budgets and regressions

- **Set budgets per critical path** (latency, bundle size, memory, query count per request) and check them in CI.
- **Assert query counts in tests** for key endpoints (e.g. `assertNumQueries` in Django) to catch N+1 regressions.
- **Alert on SLO burn,** not on single slow requests.

## Checklist

- [ ] Explicit, user-facing performance target.
- [ ] Baseline measured with percentiles under realistic data and load.
- [ ] Bottleneck identified with a profiler or trace, not intuition.
- [ ] Biggest lever applied first (less work, algorithm, round-trips, caching).
- [ ] N+1 queries and missing indexes checked.
- [ ] Caches have TTL, invalidation and stampede protection.
- [ ] Gain re-measured under identical conditions; outside the noise.
- [ ] Budget or regression test added to CI; dashboards/alerts in place.

## Examples

### N+1 query (before: 1 + 200 queries, ~850 ms)

```python
orders = Order.objects.filter(customer=customer)[:200]
for order in orders:
    print(order.id, order.shipping_address.city)   # one query per order
```

### After (2 queries, ~40 ms)

```python
orders = (Order.objects.filter(customer=customer)
          .select_related("shipping_address")
          .only("id", "shipping_address__city")[:200])
```

### Reading a query plan

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM events WHERE account_id = 42 ORDER BY created_at DESC LIMIT 50;
-- Seq Scan on events (rows=12,000,000) … Execution Time: 2140 ms
CREATE INDEX CONCURRENTLY idx_events_account_created ON events (account_id, created_at DESC);
-- Index Scan using idx_events_account_created … Execution Time: 0.9 ms
```

### Sequential → concurrent I/O (TypeScript)

```ts
// Before: ~3 × 150 ms
const user = await getUser(id); const orders = await getOrders(id); const recs = await getRecs(id);
// After: ~150 ms
const [user, orders, recs] = await Promise.all([getUser(id), getOrders(id), getRecs(id)]);
```

## Anti-patterns

- ❌ Optimizing without a profile → ✅ measure, then fix the dominant cost.
- ❌ Reporting averages → ✅ p50/p95/p99 plus throughput.
- ❌ Adding a cache to hide a missing index → ✅ fix the query first; cache what's still expensive.
- ❌ Micro-benchmarks in a dev loop without warm-up or repetition → ✅ a proper harness and statistical comparison.
- ❌ Rewriting in a "faster language" first → ✅ algorithm and I/O wins are usually 10–100× larger.
- ❌ Unbounded parallelism to go faster → ✅ bounded concurrency; protect downstream systems.

## Output format

Report as: **Target** → **Baseline** (numbers, conditions) → **Bottleneck** (evidence: profile/trace/plan excerpt) → **Change** (code diff) → **Result** (before/after table with percentiles) → **Guardrail** (benchmark, CI check or alert added). If no measurements are available, give the exact commands to collect them before proposing changes, and label any suggestion made without data as a hypothesis.

## References

- Brendan Gregg, "Systems Performance" and the USE method
- web.dev: Core Web Vitals documentation
- Use The Index, Luke (Markus Winand)
- Gil Tene, "How NOT to Measure Latency" (coordinated omission)

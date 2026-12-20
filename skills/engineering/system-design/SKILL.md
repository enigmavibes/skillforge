---
name: system-design
description: Design scalable, reliable systems — clarify requirements, do back-of-the-envelope estimates, define APIs and data models, scale with caching, replication, sharding and queues, and reason explicitly about trade-offs and failure modes. Use when designing a new system or service, preparing for a system design interview, reviewing an architecture, or planning how to scale.
license: MIT
metadata:
  title: System Design
  topic: system-design
  tags: system-design, architecture, scalability, distributed-systems, databases, caching, reliability
  version: 1.0.0
  author: enigmavibes
---

# System Design

System design is the practice of turning vague requirements into an architecture whose trade-offs are explicit. There is no single right answer; there are answers that fit the requirements, the numbers and the team. Start simple — a well-run monolith with one database serves most products far longer than people expect — and add distribution only where an estimate or a measured bottleneck demands it.

## When to use

- Designing a new system, service or major feature end to end.
- System design interviews ("design a URL shortener / chat / news feed").
- Reviewing an architecture proposal or design document.
- Planning how to scale an existing system that is hitting limits.
- Choosing between databases, sync vs async communication, monolith vs services.

## When not to use

- Writing the ADR or design doc text once decided → use `technical-documentation`.
- Optimizing a specific slow component → use `performance-optimization`.
- Code-level thread safety → use `concurrency`.
- Code-level retry/timeout implementation → use `error-handling`.

## Workflow

1. **Clarify functional requirements.** Core use cases (3–5), users, what's explicitly out of scope.
2. **Clarify non-functional requirements:** scale (DAU, requests/s, data volume), latency targets (p99), availability (99.9% ≈ 43 min downtime/month; 99.99% ≈ 4.3 min), consistency needs, durability, security/compliance, cost, team size.
3. **Estimate.** Requests/s (average and peak ≈ 2–10× average), storage per year, bandwidth, cache size. Numbers decide whether you need sharding at all.
4. **Define the API.** Main endpoints or events with request/response shapes, pagination, idempotency, auth.
5. **Design the data model.** Entities, relationships, access patterns, and the database type that fits those patterns.
6. **Draw the high-level design:** clients → CDN/load balancer → stateless services → data stores, caches, queues. Walk one request through it.
7. **Deep-dive the hardest parts:** the hot path, the biggest table, the consistency-sensitive flow.
8. **Scale and harden:** identify bottlenecks from the estimates; apply caching, replication, partitioning, async processing.
9. **Analyse failure modes:** what happens when each component is slow or down; how you detect, mitigate and recover.
10. **State trade-offs and evolution:** what you chose, what you gave up, what changes at 10× scale.

## Best practices

### Estimation cheat sheet

- **1 day ≈ 86,400 s ≈ 10⁵ s.** 1M requests/day ≈ 12 req/s average.
- **Latency orders of magnitude:** memory ~100 ns; SSD random read ~100 µs; same-datacenter round trip ~0.5 ms; cross-continent ~100–150 ms.
- **Single-node rough capacities:** a tuned Postgres primary handles thousands to tens of thousands of simple writes/s; Redis ~100k ops/s per node; a stateless app instance hundreds to a few thousand req/s depending on work.
- **Storage:** rows × average row size × replication factor × retention. Add indexes (often +30–100%).
- **Use estimates to decide,** not to impress: if peak is 200 writes/s, one database is fine.

### APIs and data

- **REST for resource CRUD and public APIs, gRPC for internal low-latency service calls, GraphQL when many clients need flexible reads, events for decoupled reactions.**
- **Use cursor-based pagination** for large or changing lists; offsets degrade at depth.
- **Make writes idempotent** (idempotency keys) so clients can retry safely.
- **Default to a relational database** (PostgreSQL) for transactional data with relationships. Choose key-value/wide-column (DynamoDB, Cassandra) for massive, simple key access; document stores for self-contained aggregates; search engines (OpenSearch) for full-text; columnar warehouses (BigQuery, ClickHouse) for analytics; object storage (S3) for blobs.
- **Model from access patterns:** list the queries first, then design tables and indexes (or partition/sort keys) to serve them.

### Scaling techniques

- **Stateless services behind a load balancer** scale horizontally; keep sessions in a shared store or tokens.
- **Cache in layers:** CDN for static and cacheable responses; application cache (Redis) for hot reads with cache-aside; define TTLs, invalidation on writes, and stampede protection.
- **Read replicas** for read-heavy workloads — accept replication lag or read-your-writes from the primary for the writer.
- **Partition (shard) only when one node can't hold the data or write load.** Pick a shard key with high cardinality and even distribution (user_id, tenant_id); avoid hot keys; use consistent hashing for rebalancing.
- **Queues and streams** (SQS, RabbitMQ, Kafka) to absorb spikes, decouple slow work (emails, video processing) and fan out events. Consumers must be idempotent.
- **Denormalize and precompute** for read-heavy views (fan-out-on-write timelines, materialized views), at the cost of write complexity.
- **Rate limit** at the edge (token bucket per user/API key) to protect the system.

### Consistency and trade-offs

- **CAP in practice:** during a network partition, choose consistency (reject some requests) or availability (serve possibly stale data). PACELC adds: even without partitions, you trade latency for consistency.
- **Use strong consistency for money, inventory and permissions;** eventual consistency for feeds, counters, analytics, search.
- **Cross-service transactions:** avoid them; if needed, use sagas with compensating actions and the transactional outbox.
- **Monolith first.** Split into services along clear domain boundaries when team scaling or independent deployment demands it — not for fashion. A modular monolith is a strong default.

### Reliability and failure modes

- **Eliminate single points of failure** for critical paths: multiple instances across availability zones, managed databases with failover.
- **Timeouts, retries with backoff, circuit breakers and bulkheads** between services to stop cascading failures.
- **Graceful degradation:** define which features can be turned off under load (load shedding, feature flags).
- **Plan data safety:** backups with tested restores, point-in-time recovery, defined RPO/RTO.
- **Observability from day one:** metrics (RED/USE), structured logs, distributed tracing, SLOs with alerts on error-budget burn.
- **Design for deploys:** rolling or blue-green releases, backward-compatible schema migrations (expand–contract).

## Checklist

- [ ] Functional scope and explicit non-goals written down.
- [ ] Non-functional targets quantified (scale, latency, availability, consistency).
- [ ] Back-of-the-envelope estimates for traffic, storage and bandwidth.
- [ ] API and data model derived from access patterns.
- [ ] High-level diagram with one request traced end to end.
- [ ] Bottlenecks addressed with justified scaling techniques.
- [ ] Failure of each component analysed: detection, mitigation, recovery.
- [ ] Trade-offs stated, with what changes at 10× scale.

## Examples

### Worked example: URL shortener (condensed)

- **Requirements:** create short link, redirect, optional expiry, basic click counts. 100M new links/month, 10:1 read/write, redirect p99 < 50 ms, 99.95% availability.
- **Estimates:** writes ≈ 100M / 2.6M s ≈ 40/s (peak ~200/s); reads ≈ 400/s (peak ~4k/s). Storage: 100M × 12 months × ~500 B ≈ 600 GB/year — fits one Postgres primary with headroom.
- **API:** `POST /links {url, expires_at?}` → `{code}` (idempotency key supported); `GET /{code}` → 301/302.
- **Data:** `links(code PK, url, owner_id, created_at, expires_at)`. Code = 7 chars base62 (3.5 × 10¹² space) from a random generator with unique-constraint retry, or an ID sequence encoded in base62.
- **Design:** CDN/edge → stateless API → Redis cache-aside (hot codes, TTL 24 h) → Postgres with a read replica. Click events → Kafka/SQS → aggregator writing daily counts (eventual consistency is fine).
- **Failure modes:** Redis down → read from DB (capacity checked for peak); DB primary down → managed failover (~30–60 s; redirects continue from cache and replica); queue backlog → counts delayed, redirects unaffected.
- **Trade-offs:** 302 keeps analytics accurate, 301 is cheaper (browser caches). At 10×: partition `links` by code hash, add regional read replicas.

### Diagram (Mermaid)

```mermaid
flowchart LR
  C[Client] --> E[CDN / Edge]
  E --> A[API service ×N]
  A --> R[(Redis cache)]
  A --> P[(Postgres primary)]
  P --> RR[(Read replica)]
  A --> Q[[Click events queue]]
  Q --> W[Aggregator worker] --> P
```

## Anti-patterns

- ❌ Microservices, Kafka and sharding for 50 req/s → ✅ a modular monolith and one database until numbers say otherwise.
- ❌ Designing before asking requirements → ✅ clarify scope and quantify targets first.
- ❌ "We'll add caching" with no invalidation plan → ✅ TTL, write invalidation and stampede protection defined.
- ❌ Distributed transactions across services → ✅ sagas, outbox, idempotent consumers.
- ❌ Ignoring failure modes → ✅ walk through each component failing.
- ❌ One shard key chosen for convenience (e.g. country) → ✅ high-cardinality, evenly distributed key.

## Output format

Present designs in this order: Requirements (functional, non-functional, out of scope) → Estimates (with arithmetic shown) → API → Data model → High-level diagram (Mermaid) with a request walkthrough → Deep dives → Scaling → Failure modes table (component, failure, impact, mitigation) → Trade-offs and evolution. In interview mode, ask clarifying questions first and keep each section concise; in design-review mode, list risks ranked by impact with a recommended change for each.

## References

- Martin Kleppmann, "Designing Data-Intensive Applications"
- Google SRE Book and SRE Workbook
- AWS Well-Architected Framework
- Alex Xu, "System Design Interview" (vol. 1 and 2)

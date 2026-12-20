---
name: microservices
description: Decide when microservices are worth it and design them well — modular monolith first, boundaries from business capabilities, one owner per data store, sync vs async communication, resilience patterns, and spotting a distributed monolith. Use when considering splitting a monolith, drawing service boundaries, designing inter-service communication, or reviewing a microservice architecture.
license: MIT
metadata:
  title: Microservices Architecture
  topic: microservices
  tags: microservices, architecture, distributed-systems, ddd, event-driven, resilience, backend
  version: 1.0.0
  author: enigmavibes
---

# Microservices Architecture

Treat microservices as an organizational and operational trade-off, not a default. Split only where independent deployment, scaling or ownership pays for the cost of networks, distributed data and operational overhead. When you do split, draw boundaries around business capabilities, give each service sole ownership of its data, and design for partial failure from day one.

## When to use

- A team asks "should we move to microservices?" or "how should we split this monolith?".
- Designing service boundaries, APIs and events for a new distributed system.
- Choosing between synchronous calls and messaging; designing sagas, outbox, idempotency.
- Reviewing an architecture that feels slow to change, fragile or chatty.

## When not to use

- A single small team, an early product or unclear domain → recommend a modular monolith (still apply the boundary advice inside it).
- Deploying and scaling individual services → use `kubernetes-deployments`.
- Cross-service tracing and SLOs → use `observability`.
- Caching between services → use `caching-strategy`.

## Workflow

1. **Name the actual problem.** Deploy contention between teams? Different scaling profiles? Fault isolation? Tech constraints? If none applies, stop: modularize the monolith instead.
2. **Check prerequisites.** Automated CI/CD, containerized deploys, centralized logging/metrics/tracing, on-call ownership per team. Without them, microservices multiply pain.
3. **Map the domain.** Event storming or capability mapping; identify bounded contexts and the language each uses.
4. **Draw boundaries** where change is cohesive and coupling is low: one service per bounded context owned by one team (Conway's Law, Team Topologies).
5. **Assign data ownership.** Each service owns its schema; others access it only via API or events.
6. **Choose communication per interaction:** sync request/response for queries needing an immediate answer; async events for notifications and cross-service workflows.
7. **Design for failure:** timeouts, retries with backoff + jitter, circuit breakers, bulkheads, idempotency, graceful degradation.
8. **Migrate incrementally** with the strangler fig pattern: route one capability at a time to the new service; never a big-bang rewrite.

## Best practices

### Deciding

- **Start with a modular monolith.** Enforce module boundaries (separate packages, no cross-module DB access, lint rules like ArchUnit/dependency-cruiser). Extract a module only when a concrete force demands it.
- **Size services to teams, not to functions.** A useful heuristic: each service owned by exactly one team; a team owns 1–5 services. Ten services per developer is a smell.
- **Count the costs explicitly:** network latency, partial failures, eventual consistency, distributed debugging, versioning, more pipelines and infra.

### Boundaries and data

- **Bound by business capability** (Orders, Payments, Catalog), not technical layers (a "database service", a "validation service").
- **Database per service.** Shared tables couple deploys and schemas — the main cause of distributed monoliths. Separate schemas on one cluster is an acceptable start if access is enforced.
- **Duplicate data deliberately** via events (read models) instead of synchronous lookups on every request.
- **No distributed transactions across services.** Use sagas (orchestrated or choreographed) with compensating actions.
- **Use the transactional outbox** to publish events atomically with the DB write; consumers must be idempotent (dedupe by event ID) since delivery is at-least-once.

### Communication

- **Prefer async for workflows** (Kafka, NATS, SQS/SNS, RabbitMQ): decouples availability and absorbs spikes.
- **Keep sync call chains shallow** (≤ 2–3 hops). Availability multiplies: five services at 99.9% in a chain ≈ 99.5%.
- **Contracts are products:** versioned APIs (OpenAPI/gRPC protobuf), additive changes only, consumer-driven contract tests (Pact), schema registry for events.
- **API gateway / BFF** at the edge for auth, rate limiting and aggregation — keep business logic out of it.

### Resilience

- **Every remote call has a timeout** (set from the callee's p99 plus margin) and a bounded retry policy with exponential backoff and jitter — retries only on idempotent operations or with idempotency keys.
- **Circuit breakers** to fail fast when a dependency is down; **bulkheads** (separate pools) so one slow dependency doesn't exhaust all threads/connections.
- **Graceful degradation:** serve cached or partial data (recommendations hidden, not checkout broken).
- **Backpressure and load shedding** at queues and ingress; dead-letter queues with alerting.
- **Propagate trace context** and correlation IDs across every hop and message.

### Smells of a distributed monolith

- Services must be deployed together or in a fixed order.
- One change routinely touches 3+ services.
- Services read or write each other's tables.
- Long synchronous call chains for a single user request; one service down takes everything down.
- A shared "common" library with domain models that every service must upgrade in lockstep.

## Checklist

- [ ] Concrete forces for splitting identified; modular monolith considered.
- [ ] CI/CD, observability and team ownership in place before extracting services.
- [ ] Boundaries follow bounded contexts; each service owned by one team.
- [ ] Each service owns its data; no cross-service table access.
- [ ] Sync chains shallow; async used for workflows; contracts versioned and tested.
- [ ] Outbox + idempotent consumers; sagas with compensations instead of 2PC.
- [ ] Timeouts, retries with jitter, circuit breakers, bulkheads on every dependency.
- [ ] Distributed tracing and correlation IDs end to end.
- [ ] Migration path uses strangler fig, one capability at a time.

## Examples

### Should we split? (worked decision)

Context: 6 engineers, one Rails monolith, deploys twice a week, slow test suite, one heavy PDF-generation job that spikes CPU.

Recommendation: keep the monolith, modularize it (enforce boundaries for `billing`, `catalog`, `accounts`), fix the test suite with parallelization, and extract only **PDF generation** into a worker consuming a queue — it has a different scaling profile and no shared transactional data. Revisit when there are 3+ teams blocking each other on deploys.

### Order placement: sync chain → event-driven saga

```text
Before (sync, fragile):
  API → Orders → Inventory (reserve) → Payments (charge) → Shipping (create)
  any service down = order fails; total latency = sum of all hops

After (saga, async):
  API → Orders: write order(PENDING) + outbox "OrderPlaced"  → 202 Accepted
  Inventory  consumes OrderPlaced    → "StockReserved" | "StockRejected"
  Payments   consumes StockReserved  → "PaymentCaptured" | "PaymentFailed"
  Orders     consumes results        → CONFIRMED, or compensates:
             PaymentFailed → emit "ReleaseStock" → order CANCELLED
  All consumers dedupe by event_id; DLQ + alert on poison messages.
```

## Anti-patterns

- ❌ Microservices for a 3-person startup "to scale later" → ✅ modular monolith with clean seams.
- ❌ Shared database across services → ✅ database per service, data shared via APIs/events.
- ❌ Entity services (`CustomerService`, `AddressService`) with CRUD only → ✅ capability services owning behavior and data.
- ❌ Retrying everything immediately, forever → ✅ bounded retries, backoff + jitter, idempotency keys.
- ❌ Publishing events after commit with a separate call (lost on crash) → ✅ transactional outbox.
- ❌ Big-bang rewrite → ✅ strangler fig, measured capability by capability.
- ❌ Lockstep shared domain library → ✅ duplicated, versioned contracts per service.

## Output format

Give a recommendation first (split / don't split / extract only X) with the forces that justify it. Then a boundary map (service → capability → owned data → owning team), a communication table (interaction → sync/async → contract), the resilience measures per dependency, and an incremental migration plan with milestones. For reviews, list distributed-monolith smells found, ranked by impact, each with a remedy.

## References

- Building Microservices and Monolith to Microservices (Sam Newman)
- Domain-Driven Design (Eric Evans); Implementing Domain-Driven Design (Vaughn Vernon)
- Team Topologies (Skelton & Pais)
- Release It! (Michael Nygard)
- microservices.io pattern catalog (Chris Richardson)

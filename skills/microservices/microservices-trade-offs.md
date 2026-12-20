---
name: Microservices Trade-offs
slug: microservices-trade-offs
domain: microservices
description: Split services only when it pays off.
keywords: microservices, architecture, distributed, services
models: all
version: 1.0.0
---

## Practices
- Start with a modular monolith; split when teams/scaling actually demand it.
- Draw boundaries around business capabilities; services own their data.
- Communicate async where possible; design for partial failure (timeouts, retries, circuit breakers).
- Make each service independently deployable and observable.

## Pitfalls
- Distributed monolith (chatty, coupled); shared database; premature splitting.

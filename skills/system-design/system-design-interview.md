---
name: System Design Interview
slug: system-design-interview
domain: system-design
description: Structure a scalable-system design answer.
keywords: system design, scalability, architecture, interview
models: all
version: 1.0.0
---

## When to use
Designing a system, in an interview or for real.

## Framework
1. Clarify requirements, scale (QPS, data size), and constraints.
2. Define the API and data model first.
3. Sketch the high-level architecture (clients, services, stores, queues).
4. Address scale: caching, replication, sharding, load balancing, CDN.
5. Discuss trade-offs, bottlenecks, and failure modes explicitly.

## Pitfalls
- Jumping to a solution before nailing requirements.
- Ignoring the read/write ratio and consistency needs.

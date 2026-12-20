---
name: Logs, Metrics, Traces
slug: logs-metrics-traces
domain: observability
description: See what your system is doing in production.
keywords: observability, logging, metrics, tracing, monitoring
models: all
version: 1.0.0
---

## Practices
- Structured logs (JSON) with correlation/trace ids; log events, not noise.
- Metrics for the four golden signals: latency, traffic, errors, saturation.
- Distributed tracing across services; alert on symptoms (SLOs), not every blip.
- Make dashboards answer "is it broken and where".

## Pitfalls
- Logging secrets/PII; alert fatigue; metrics no one looks at.

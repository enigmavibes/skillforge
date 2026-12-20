---
name: observability
description: Instrument services so production behavior can be understood and debugged — structured logs, RED/USE metrics and golden signals, distributed traces with OpenTelemetry, SLOs with error budgets, and alerts on user-facing symptoms. Use when adding monitoring to a service, designing dashboards or alerts, reducing alert noise, defining SLOs, or debugging an issue you can't see.
license: MIT
metadata:
  title: Observability
  topic: observability
  tags: observability, monitoring, opentelemetry, logging, metrics, tracing, slo, sre
  version: 1.0.0
  author: enigmavibes
---

# Observability

Make every service answerable: "Is it healthy for users? If not, where and why?" Combine the three signals deliberately — metrics to detect, traces to locate, logs to explain — correlated by shared IDs and consistent resource attributes. Alert on user pain measured against SLOs, not on every CPU spike.

## When to use

- Instrumenting a new service or adding OpenTelemetry to an existing one.
- Designing dashboards, SLOs and alert rules; reducing pager fatigue.
- Debugging a production issue that current telemetry can't explain.
- Reviewing logging practices (cost, PII, usefulness).

## When not to use

- Running an active outage → use `incident-response` (then come back here for the gaps it revealed).
- Reducing telemetry vendor bills as a pure cost exercise → use `cloud-cost-optimization` alongside this.
- Kubernetes probe configuration → use `kubernetes-deployments`.

## Workflow

1. **Define what "working" means for users.** Critical user journeys (login, checkout, API call) and their SLIs: availability (good/valid requests) and latency (requests under threshold).
2. **Set SLOs** (e.g., 99.9% of checkout requests succeed over 28 days; 95% under 300 ms) and the resulting error budget.
3. **Instrument with OpenTelemetry**: auto-instrumentation for HTTP/gRPC/DB clients first, then manual spans around business-critical operations. Export via the OTel Collector.
4. **Emit RED metrics per service/endpoint** (Rate, Errors, Duration histograms) and USE metrics for resources (Utilization, Saturation, Errors).
5. **Structure logs** as JSON with trace/span IDs, consistent field names and levels.
6. **Build dashboards top-down:** SLO status → golden signals per service → dependencies → resources.
7. **Alert on SLO burn rate**, route by ownership, attach runbooks. Everything else is a dashboard or a ticket, not a page.
8. **Review monthly:** alert quality (actionable %, pages per on-call shift), SLO attainment, telemetry cost.

## Best practices

### Logs

- **Structured JSON, one event per line**, with `timestamp` (UTC, ISO 8601), `level`, `service`, `env`, `version`, `trace_id`, `span_id`, `message`, plus event fields. No multi-line free text.
- **Log events, not narration.** One wide, context-rich line per request/operation beats ten "entering function" lines.
- **Levels mean something:** ERROR = needs attention/failed operation, WARN = degraded but handled, INFO = business events, DEBUG off in production (or dynamically enabled).
- **Never log secrets or raw PII** (tokens, passwords, card numbers, full emails). Redact at the source and again in the Collector pipeline.
- **Set retention deliberately** (hot 7–30 days) and sample noisy success logs.

### Metrics

- **RED for request-driven services, USE for resources, the four golden signals** (latency, traffic, errors, saturation) on every dashboard.
- **Use histograms for latency,** never averages; report p50/p95/p99. Prefer native/exponential histograms where the backend supports them.
- **Control cardinality.** Labels with unbounded values (user ID, request ID, full URL) explode cost and break backends. Use route templates (`/users/{id}`), put high-cardinality detail in traces/logs.
- **Follow naming conventions:** OpenTelemetry semantic conventions (`http.server.request.duration`) or Prometheus style (`http_requests_total`, base units: seconds, bytes).

### Traces

- **Propagate W3C Trace Context** (`traceparent`) across HTTP, gRPC and message queues — including producer → consumer links.
- **Name spans by operation, not by instance** (`GET /orders/{id}`, `db.query orders.select`), with attributes per semantic conventions.
- **Sample smartly:** head sampling (e.g., 10%) for volume, tail sampling in the Collector to keep 100% of errors and slow traces.
- **Correlate:** inject `trace_id` into logs and use exemplars to jump from a latency spike to a trace.

### SLOs and alerting

- **Page only on symptoms users feel**: SLO burn rate, not CPU at 80%. Causes (disk filling, cert expiring) get tickets with lead time.
- **Multi-window, multi-burn-rate alerts:** page when 2% of the 30-day budget burns in 1 h (burn rate 14.4, confirmed on a 5 min window) or 5% in 6 h (rate 6); ticket on slower burns.
- **Every page has an owner, a runbook link and a dashboard link.** If nobody would act on it at 3 a.m., it is not a page.
- **Track alert quality:** target > 80% actionable pages and ≤ 2 pages per on-call shift on average.
- **Use the error budget** for decisions: budget exhausted → prioritize reliability work over features.

### Pipeline

- **Run an OpenTelemetry Collector** (agent + gateway) to batch, redact, sample, enrich with resource attributes (`service.name`, `service.version`, `deployment.environment`, k8s metadata) and fan out to backends — no vendor lock-in in app code.
- **Monitor the monitoring:** Collector drops, ingestion lag, and a dead-man's-switch alert that fires if alerting itself stops.

## Checklist

- [ ] Critical user journeys listed with SLIs and SLOs; error budget defined.
- [ ] OpenTelemetry SDK + auto-instrumentation; `service.name`, `version`, `environment` set.
- [ ] RED metrics per endpoint with latency histograms; USE metrics for resources.
- [ ] No unbounded-cardinality metric labels.
- [ ] JSON logs with trace/span IDs; no secrets/PII; retention set.
- [ ] Trace context propagated through HTTP and queues; errors and slow traces kept by tail sampling.
- [ ] Alerts are burn-rate based, owned, with runbooks; cause-based checks route to tickets.
- [ ] Dashboards go SLO → service → dependency → resource.
- [ ] Dead-man's switch on the alerting pipeline.

## Examples

### Log line: before → after

```text
ERROR something went wrong!!! user=jane.doe@mail.com token=eyJhbGci...
```

```json
{"timestamp":"2026-03-04T10:15:22.481Z","level":"error","service":"checkout","version":"1.42.0","env":"prod","trace_id":"4bf92f3577b34da6a3ce929d0e0e4736","span_id":"00f067aa0ba902b7","event":"payment.authorize.failed","order_id":"ord_8812","provider":"stripe","error.type":"CardDeclined","duration_ms":412}
```

### Burn-rate alert (Prometheus)

```yaml
groups:
  - name: checkout-slo
    rules:
      - alert: CheckoutErrorBudgetFastBurn
        expr: |
          (sum(rate(http_server_requests_total{service="checkout",code=~"5.."}[1h]))
            / sum(rate(http_server_requests_total{service="checkout"}[1h]))) > (14.4 * 0.001)
          and
          (sum(rate(http_server_requests_total{service="checkout",code=~"5.."}[5m]))
            / sum(rate(http_server_requests_total{service="checkout"}[5m]))) > (14.4 * 0.001)
        labels: { severity: page, team: payments }
        annotations:
          summary: "Checkout burning 30-day error budget >14x"
          runbook_url: "https://runbooks.example.com/checkout/error-budget"
```

### Noise reduction (worked)

Before: 140 alerts/week, 9% actionable (CPU > 80%, single pod restarts, disk > 70%). After: 2 burn-rate pages per service, disk/cert forecasts as tickets, restarts on dashboards → 6 pages/week, 85% actionable.

## Anti-patterns

- ❌ Alerting on CPU/memory thresholds that users never feel → ✅ page on SLO burn; causes become tickets.
- ❌ Average latency on dashboards → ✅ percentiles from histograms.
- ❌ `user_id` as a metric label → ✅ in trace attributes or logs.
- ❌ Unstructured `console.log` strings → ✅ structured events with trace correlation.
- ❌ 100% trace sampling forever, or none at all → ✅ head + tail sampling keeping errors and slow requests.
- ❌ Dashboards with 60 panels nobody reads → ✅ a small top-down set tied to SLOs.
- ❌ Logging request bodies "for debugging" → ✅ log identifiers and outcomes; redact PII.

## Output format

When designing: list journeys → SLIs → SLOs, then the instrumentation plan (SDK, spans, metrics, log fields), then alert rules with severities and routing, then the dashboard outline. When reviewing: findings grouped by signal (logs, metrics, traces, alerts), each with the problem, its impact (cost, noise, blind spot) and a concrete fix or config snippet.

## References

- Google SRE Book and SRE Workbook (SLOs, alerting on SLOs)
- OpenTelemetry specification and semantic conventions
- Observability Engineering (Majors, Fong-Jones, Miranda)
- Brendan Gregg's USE Method; Tom Wilkie's RED Method

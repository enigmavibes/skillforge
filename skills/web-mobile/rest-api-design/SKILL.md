---
name: rest-api-design
description: Design consistent, evolvable HTTP/REST APIs - resource modeling, correct methods and status codes, RFC 9457 problem-details errors, cursor pagination, filtering, versioning and idempotency keys. Use when designing new endpoints, writing an OpenAPI spec, reviewing an API for consistency, or planning a breaking change.
license: MIT
metadata:
  title: REST API Design
  topic: api-design
  tags: rest, api, http, openapi, pagination, versioning, idempotency
  version: 1.0.0
  author: enigmavibes
---

# REST API Design

Design HTTP APIs that clients can learn from one endpoint and predict the rest: nouns for resources, HTTP semantics used correctly, one error format, one pagination style, safe retries and a clear evolution policy. The contract (OpenAPI 3.1) is written before the code and is the single source of truth for docs, mocks, SDKs and tests.

## When to use

- Designing a new public, partner or internal HTTP API, or adding endpoints to one.
- Writing or reviewing an OpenAPI spec.
- Standardizing errors, pagination, filtering or naming across services.
- Making write operations safe to retry (payments, orders, webhooks).
- Planning versioning, deprecation or a breaking change.

## When not to use

- Graph-shaped client-driven data needs → `graphql-schema-design`.
- Login flows, tokens and authorization models → `authentication`.
- Service decomposition and internal messaging → use an architecture/system-design skill.

## Workflow

1. **List the consumers and use cases.** Who calls it (web app, mobile, partners), with which top 10 tasks. Design for those tasks, not for the database tables.
2. **Model resources and relationships.** Nouns, plural collections, identifiers (opaque strings, e.g. `ord_9f2k…`), sub-resources only for true ownership (max one level: `/orders/{id}/items`).
3. **Map operations to methods** and decide which are idempotent; model non-CRUD actions explicitly.
4. **Define shared conventions once:** naming case, timestamps, money, errors, pagination, filtering, rate-limit headers, auth.
5. **Write the OpenAPI 3.1 spec** with examples for every response; lint it (Spectral/Redocly) against your style guide.
6. **Review with a consumer** using a mock server (Prism) before implementing.
7. **Implement with contract tests** and publish docs + changelog.

## Best practices

### Resources and URLs

- **Plural nouns, lowercase, hyphenated:** `/v1/payment-intents/{id}`. No verbs in paths, no file extensions.
- **Actions that are not CRUD become sub-resources or controller endpoints**: `POST /orders/{id}/cancel` is acceptable and clearer than a `PATCH` with `status: "cancelled"` that hides side effects.
- **Consistent field naming** (`snake_case` or `camelCase` — pick one for the whole API), ISO 8601 UTC timestamps (`2026-03-01T12:00:00Z`), money as integer minor units + currency (`{ "amount": 1999, "currency": "EUR" }`), enums as lowercase strings.
- **Return the full resource** after create/update so clients don't need a second GET.
- **Opaque, prefixed IDs** prevent enumeration and make logs readable; never expose auto-increment integers publicly.

### Methods and status codes

- **GET** safe and cacheable; **PUT** full replace, idempotent; **PATCH** partial update (JSON Merge Patch `application/merge-patch+json`); **DELETE** idempotent; **POST** create or action, not idempotent unless keyed.
- **Use precise codes:** `200` OK, `201` Created + `Location` header, `202` Accepted for async jobs (return a status URL), `204` No Content, `400` malformed, `401` unauthenticated, `403` authenticated but forbidden, `404` not found (also for resources the caller must not know exist), `409` conflict/state violation, `412` precondition failed (ETag mismatch), `415`, `422` validation failed, `429` rate limited + `Retry-After`, `500`/`503` server side.
- **Never return `200` with `{ "error": … }`** — proxies, caches, SDKs and monitoring all rely on status codes.

### Errors (RFC 9457 Problem Details)

- **One error shape everywhere**, content type `application/problem+json`, fields `type` (stable URI), `title`, `status`, `detail`, `instance`, plus extensions like `errors[]` for field-level validation and a `request_id`.
- **Machine-readable `type`/`code`, human-readable `detail`.** Clients branch on the code, never on message text.
- **Never leak stack traces, SQL or internal hostnames.**

### Pagination, filtering, sorting

- **Cursor pagination by default:** `?limit=50&cursor=eyJpZCI6…` returning `{ "data": [...], "next_cursor": "…" }` (or a `Link` header). Offsets drift and degrade on large tables; reserve them for small admin lists.
- **Cap `limit`** (default 20–50, max 100–200) and document it.
- **Filtering via explicit query params** (`?status=open&created_after=2026-01-01`), sorting via `?sort=-created_at,name`.
- **Sparse fieldsets/expansion** (`?expand=customer`) instead of building N bespoke endpoints.

### Idempotency and concurrency

- **Accept an `Idempotency-Key` header on every unsafe POST** that creates side effects. Store key + request hash + response for 24 h+; replay the stored response on retry; return `409`/`422` if the same key comes with a different body.
- **Optimistic concurrency with `ETag` + `If-Match`** on updates; return `412` on mismatch to prevent lost updates.
- **Async operations:** `202` + operation resource `GET /operations/{id}` with `status`, or webhooks signed with HMAC and retried with backoff.

### Versioning and evolution

- **Additive changes are non-breaking:** new optional fields, new endpoints, new enum values (document that clients must tolerate unknown values).
- **Breaking changes require a new version**: URL major version (`/v1`) is the simplest to operate; date-based header versions (`Api-Version: 2026-03-01`) suit APIs with frequent evolution.
- **Deprecate with notice:** `Deprecation` and `Sunset` headers, changelog, at least 6–12 months for external consumers, usage metrics per version before removal.

### Operational concerns

- **Rate limits** documented with `RateLimit-*`/`Retry-After` headers.
- **HTTPS only, auth via `Authorization: Bearer`**, never API keys in query strings (they end up in logs).
- **Correlation ID** (`X-Request-Id` or W3C `traceparent`) echoed in responses and errors.
- **Caching:** `Cache-Control` and `ETag` on GETs; `304 Not Modified` support.

## Checklist

- [ ] Resources are plural nouns; no verbs except explicit action endpoints.
- [ ] Methods match semantics; POST that creates side effects accepts `Idempotency-Key`.
- [ ] Status codes precise; `201` + `Location` on create; no `200` errors.
- [ ] All errors use `application/problem+json` with stable `type` and field `errors`.
- [ ] Collections use cursor pagination with a capped `limit`.
- [ ] Naming, timestamps (ISO 8601 UTC), money (minor units + currency) consistent.
- [ ] Updates support `ETag`/`If-Match` where lost updates matter.
- [ ] Versioning and deprecation policy documented; clients tolerate unknown fields/enums.
- [ ] OpenAPI 3.1 spec linted, with examples, and contract tests in CI.

## Examples

### Before

```
POST /createOrder            → 200 { "success": false, "msg": "qty invalid" }
GET  /getOrders?page=37      → 200 [ ...10000 rows... ]
POST /orders/123/update      → 200 { "ok": true }
```

### After

```http
POST /v1/orders
Idempotency-Key: 6c1f6b5e-3a2d-4f7b-9d0c-1e2f3a4b5c6d
Content-Type: application/json

{ "customer_id": "cus_8Hq2", "items": [{ "sku": "TSHIRT-M", "quantity": 0 }] }
```

```http
HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://api.example.com/problems/validation-error",
  "title": "Request validation failed",
  "status": 422,
  "detail": "One or more fields are invalid.",
  "instance": "/v1/orders",
  "request_id": "req_01J9ZK…",
  "errors": [{ "pointer": "/items/0/quantity", "code": "too_small", "detail": "Must be at least 1." }]
}
```

```http
GET /v1/orders?status=open&sort=-created_at&limit=50
→ 200 { "data": [ … ], "next_cursor": "b3JkXzk5OQ", "has_more": true }

PATCH /v1/orders/ord_9f2k
If-Match: "v7"
Content-Type: application/merge-patch+json
{ "shipping_address": { "line1": "12 rue Exemple" } }
→ 200 (full order, ETag: "v8")   or   412 if someone changed it first
```

## Anti-patterns

- ❌ Verbs in URLs (`/getUser`) → ✅ `GET /users/{id}`.
- ❌ `200 OK` with an error body → ✅ proper 4xx/5xx with problem details.
- ❌ Offset pagination on large, changing tables → ✅ cursor pagination.
- ❌ Retrying POST /payments blindly → ✅ `Idempotency-Key` with stored replay.
- ❌ Exposing DB schema as the API → ✅ resources shaped around consumer tasks.
- ❌ Floats for money → ✅ integer minor units + ISO 4217 currency.
- ❌ Silent breaking changes in `/v1` → ✅ additive evolution or a new version with Sunset headers.
- ❌ Different error shapes per team → ✅ one RFC 9457 format enforced by linting.

## Output format

When designing: give the resource list, an endpoint table (Method · Path · Purpose · Success code · Errors · Idempotent?), the shared conventions, and an OpenAPI 3.1 excerpt with request/response examples. When reviewing: findings grouped by consistency, correctness of HTTP semantics, safety (idempotency/concurrency), and evolvability, each with the current and proposed contract.

## References

- RFC 9110 (HTTP Semantics), RFC 9457 (Problem Details), RFC 7396 (JSON Merge Patch)
- IETF drafts: Idempotency-Key header, RateLimit headers; RFC 8594 (Sunset)
- OpenAPI Specification 3.1
- Google API Design Guide, Microsoft REST API Guidelines, Zalando RESTful API Guidelines

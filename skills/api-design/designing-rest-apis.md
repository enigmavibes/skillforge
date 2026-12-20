---
name: Designing REST APIs
slug: designing-rest-apis
domain: api-design
description: Design clear, consistent, evolvable HTTP APIs.
keywords: api, rest, http, endpoint, design
models: all
version: 1.0.0
---

## When to use
Designing or extending an HTTP API.

## Principles
- Resources are nouns, plural: `/orders`, `/orders/{id}`. Verbs are HTTP methods.
- Use status codes correctly: 200/201/204, 400/401/403/404/409, 422, 5xx.
- Be consistent: naming, pagination, error shape everywhere the same.
- Version from day one (`/v1`); never break a published contract.
- Return a machine-readable error body: code, message, details.

## Pitfalls
- 200 OK with an error inside; chatty endpoints; leaking internals in errors.

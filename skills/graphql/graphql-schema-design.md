---
name: GraphQL Schema Design
slug: graphql-schema-design
domain: graphql
description: Design schemas that are a joy to query.
keywords: graphql, schema, api, query
models: all
version: 1.0.0
---

## Practices
- Design the schema around client needs, not your database tables.
- Use clear types, nullability that reflects reality, and enums for fixed sets.
- Solve N+1 with batching/dataloaders; paginate with connections.
- Version by evolving the schema (add, deprecate) rather than breaking.

## Pitfalls
- Exposing raw DB models; unbounded queries; over-nesting that lets clients DoS you.

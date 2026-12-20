---
name: Database Indexing
slug: database-indexing
domain: databases
description: Index for fast queries without over-indexing.
keywords: database, index, sql, query, performance
models: all
version: 1.0.0
---

## When to use
Queries are slow or a table is growing.

## Practices
- Index columns used in WHERE, JOIN and ORDER BY.
- Composite index column order = equality first, then range, then sort.
- Use EXPLAIN/EXPLAIN ANALYZE to confirm an index is actually used.
- Covering indexes can avoid table lookups entirely.

## Pitfalls
- Indexing everything — each index slows writes and uses space.
- Functions on indexed columns in WHERE (`WHERE lower(x)=...`) defeat the index.

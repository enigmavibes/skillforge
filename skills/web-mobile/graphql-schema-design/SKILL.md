---
name: graphql-schema-design
description: Design GraphQL schemas that are client-driven, safely nullable, paginated with connections, free of N+1 queries via DataLoader, protected by cost limits, and evolvable without versions. Use when designing or reviewing a GraphQL schema, adding types or mutations, fixing resolver performance, or hardening a GraphQL API.
license: MIT
metadata:
  title: GraphQL Schema Design
  topic: graphql
  tags: graphql, api, schema, dataloader, pagination, federation, performance
  version: 1.0.0
  author: enigmavibes
---

# GraphQL Schema Design

Design a schema as a product for its clients: shaped around how screens consume data, not around tables or microservices. A good schema has precise nullability, predictable pagination, mutations that return useful payloads, errors clients can branch on, resolvers that batch their data access, and guardrails against expensive queries. It evolves continuously through additive changes and deprecation instead of versions.

## When to use

- Designing a new GraphQL API or adding types, fields, queries, mutations or subscriptions.
- Reviewing a schema PR for nullability, naming, pagination and breaking changes.
- Diagnosing slow queries, N+1 database calls or resolver fan-out.
- Securing a public or partner GraphQL endpoint (depth/cost limits, persisted queries).
- Splitting a schema across teams with federation.

## When not to use

- Simple CRUD for a few known consumers, or public cacheable resources → `rest-api-design` may serve better.
- Authentication flows and token handling → `authentication` (this skill covers per-field authorization only).

## Workflow

1. **Start from client queries.** Collect the actual screens and write the queries they need first; the schema is whatever makes those queries natural.
2. **Model the domain graph.** Types as business entities, edges as relationships; hide storage details (join tables, foreign keys).
3. **Decide nullability field by field** using the rules below.
4. **Design mutations** as specific business actions with input and payload types.
5. **Specify pagination, errors, and auth** conventions once, apply everywhere.
6. **Implement resolvers with DataLoader** per request; add tracing to see resolver timings.
7. **Add guardrails:** depth/cost limits, persisted queries for first-party clients, timeouts.
8. **Check every change** with schema diffing (GraphQL Inspector, Apollo/Hive schema checks) against real client operations in CI.

## Best practices

### Shape and naming

- **Types are nouns in PascalCase, fields camelCase, enums SCREAMING_SNAKE_CASE.**
- **Expose relationships, not IDs:** `order.customer: Customer!` rather than `order.customerId: ID!` (you can keep both).
- **Global object identification:** every entity implements `Node { id: ID! }` with globally unique opaque IDs; `node(id:)` enables refetching and client caches (Relay, Apollo).
- **Specific over generic.** `publishPost(input:)` beats `updatePost(input: { status: PUBLISHED })`; generic update mutations hide business rules and authorization.
- **Avoid "god" JSON scalars**; use custom scalars only for well-defined formats (`DateTime`, `URL`, `Email`, `Money` as an object type).

### Nullability

- **Nullable by default for fields that hit other services or may fail independently.** A non-null field that errors nulls its parent, propagating up — one failed `avatarUrl!` can wipe out the whole `viewer`.
- **Non-null for identity and guaranteed values:** `id: ID!`, `createdAt: DateTime!`, scalar fields stored on the same row.
- **Lists:** `[Item!]!` — the list exists (possibly empty) and contains no null holes.
- **Arguments and inputs:** non-null when required; adding a required argument later is a breaking change, adding an optional one is not.

### Pagination

- **Use Relay-style connections for any list that can grow:** `posts(first: Int, after: String): PostConnection!` with `edges { cursor node }`, `pageInfo { hasNextPage endCursor }`, and optionally `nodes` as a shortcut.
- **Cap `first`** (e.g., max 100) and require it on large collections.
- **Put edge-specific data on the edge** (e.g., `role` on a team membership edge).

### Mutations

- **One input, one payload:** `createOrder(input: CreateOrderInput!): CreateOrderPayload!`. Payloads return the changed object(s) so client caches update, plus typed errors.
- **Model expected business errors in the schema** with result unions or an `errors` field: `union CreateOrderResult = CreateOrderSuccess | OutOfStock | InvalidAddress`. Reserve the top-level `errors` array for unexpected failures (bugs, auth, timeouts).
- **Idempotency:** accept a `clientMutationId`/idempotency key on payment-like mutations.

### Performance and N+1

- **Create one DataLoader per entity per request** so `posts { author }` triggers one batched `WHERE id IN (...)` query instead of N.
- **Keep resolvers thin;** call domain services, never embed SQL in resolvers.
- **Use lookahead sparingly** (inspect selected fields) for joins that matter; measure with resolver tracing (OpenTelemetry).
- **Cache at the right layer:** DataLoader for per-request dedupe, a shared cache (Redis) for hot entities, CDN/GET caching for persisted public queries.

### Security and limits

- **Limit depth (e.g., 10) and compute query cost** (fields × list sizes) with a max per request and per client per minute.
- **Persisted/trusted queries for first-party apps:** the server only executes pre-registered operation hashes; ad-hoc queries are allowed only for public developer access with stricter limits.
- **Disable introspection in production for private APIs**, keep it in staging.
- **Authorize in the domain layer per object/field**, not only at the gateway; return null + error or a typed `NotAuthorized` result.
- **Timeouts and max aliases/batch size** to prevent amplification attacks.

### Evolution

- **No versions; deprecate:** `@deprecated(reason: "Use fullName. Removal after 2026-09-01.")`, track field usage, remove only when usage hits zero.
- **Breaking changes:** removing/renaming fields, changing types or nullability from nullable → non-null on input, or non-null → nullable on output. Schema checks against recorded operations catch them.
- **Federation (Apollo Federation 2 / GraphQL Fusion)** when multiple teams own subgraphs: entities with `@key`, each team owns its fields, a schema registry composes and checks.

## Checklist

- [ ] Schema derived from real client queries; no table-shaped types.
- [ ] Nullability decided per field; lists are `[T!]!`.
- [ ] Growing lists use connections with capped `first`.
- [ ] Mutations: single input, payload returning changed objects, typed business errors.
- [ ] DataLoader for every relationship resolver; no N+1 in traces.
- [ ] Depth and cost limits, timeouts; persisted queries for first-party clients.
- [ ] Field-level authorization in the domain layer.
- [ ] Deprecations have reasons and dates; schema checks run in CI.

## Examples

### Before: table-shaped, fragile

```graphql
type Query {
  getUsers: [User]
  updateUser(id: Int, data: JSON): Boolean
}
type User { id: Int, team_id: Int, avatar: String!, posts: [Post] }
```

Problems: verbs in queries, mutation inside `Query`, untyped `JSON`, integer IDs, foreign keys exposed, unbounded list, non-null `avatar` that will null the parent if the image service fails, `Boolean` mutation result.

### After

```graphql
interface Node { id: ID! }

type User implements Node {
  id: ID!
  name: String!
  team: Team
  avatarUrl(size: Int = 64): URL
  posts(first: Int = 20, after: String): PostConnection!
}

type PostConnection { edges: [PostEdge!]! pageInfo: PageInfo! }
type PostEdge { cursor: String! node: Post! }

type Query {
  viewer: User
  user(id: ID!): User
  node(id: ID!): Node
}

input RenameUserInput { userId: ID!, name: String! }
type RenameUserSuccess { user: User! }
type NameTaken { message: String!, suggestion: String }
union RenameUserResult = RenameUserSuccess | NameTaken

type Mutation {
  renameUser(input: RenameUserInput!): RenameUserResult!
}
```

### DataLoader resolver

```ts
const createLoaders = () => ({
  userById: new DataLoader<string, User | null>(async (ids) => {
    const rows = await db.user.findMany({ where: { id: { in: [...ids] } } });
    const map = new Map(rows.map(r => [r.id, r]));
    return ids.map(id => map.get(id) ?? null); // same order as keys
  }),
});
// context: ({ req }) => ({ loaders: createLoaders(), user: req.user })
const resolvers = { Post: { author: (p, _, ctx) => ctx.loaders.userById.load(p.authorId) } };
```

## Anti-patterns

- ❌ Mirroring the database schema → ✅ client-driven domain graph.
- ❌ Everything non-null → ✅ non-null only where failure is impossible; partial results survive.
- ❌ `users: [User]` returning 50 000 rows → ✅ connection with capped `first`.
- ❌ Resolvers querying the DB per parent → ✅ request-scoped DataLoader.
- ❌ `updateX(data: JSON)` → ✅ intent-specific mutations with typed inputs.
- ❌ All errors in the top-level `errors` string → ✅ typed result unions for expected failures.
- ❌ Public endpoint with unlimited depth → ✅ cost analysis, depth limit, persisted queries.
- ❌ `/graphql/v2` → ✅ continuous evolution with `@deprecated` and usage tracking.

## Output format

When designing: present the SDL for the new types grouped by domain, followed by example client operations, then notes on nullability, pagination, errors and resolver batching. When reviewing: a list of findings labeled breaking / risk / style, each with the current SDL and the proposed SDL.

## References

- GraphQL Specification (October 2021 edition and later working drafts)
- Relay Cursor Connections Specification and Global Object Identification
- graphql.org best practices; "Production Ready GraphQL" (Marc-André Giroux)
- DataLoader README; Apollo Federation 2 documentation
- OWASP GraphQL Cheat Sheet

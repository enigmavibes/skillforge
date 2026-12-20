---
name: mcp-server-design
description: Design and build Model Context Protocol servers whose tools LLMs use correctly, with clear naming and descriptions, tight input schemas, concise outputs, actionable errors, pagination, secure auth and solid testing. Use when creating or reviewing an MCP server, exposing an API or database to AI assistants, or fixing tools that models misuse, ignore or call with bad arguments.
license: MIT
metadata:
  title: MCP Server Design
  topic: mcp
  tags: mcp, model-context-protocol, tools, llm, api-design, ai-agents, json-schema
  version: 1.0.0
  author: enigmavibes
---

# MCP Server Design

Build MCP servers that an AI model can use the way a good engineer uses a well-documented API: it picks the right tool, passes valid arguments, gets compact useful results, and recovers from errors on its own. Design for the model as the user — then secure it as if the model could be manipulated.

## When to use

- Creating a new MCP server for a product, internal API, database or file system.
- Wrapping an existing REST/GraphQL API as MCP tools.
- Reviewing an MCP server before publishing it or connecting it to a client.
- Models misuse a server's tools: wrong tool choice, malformed arguments, giant outputs, loops.

## When not to use

- Designing the agent that consumes tools → use `ai-agent-design`.
- Writing system prompts → use `prompt-engineering`.
- Measuring tool-use success at scale → use `llm-evals`.

## Workflow

1. **List the user tasks, not the endpoints.** Write 10–20 realistic requests users will make through an assistant ("find unpaid invoices from last month and remind the customers").
2. **Map tasks to primitives.** Tools for actions and queries the model decides to call; resources for readable context (files, records) the client can attach; prompts for reusable user-invoked templates.
3. **Design a small tool set.** Consolidate multi-call workflows into task-level tools; aim for clarity over completeness.
4. **Write names, descriptions and schemas.** Treat them as the prompt the model reads every time.
5. **Shape outputs.** Concise by default, detailed on request, paginated, with stable IDs.
6. **Design errors.** Validation and business errors returned as tool results the model can act on.
7. **Choose transport and auth.** stdio for local tools; Streamable HTTP for remote servers with OAuth 2.1 per the MCP authorization spec.
8. **Test.** Schema/unit tests, MCP Inspector for manual checks, and an eval of real tasks with a real model measuring tool-selection and success rate.
9. **Version and document.** Changelog, deprecation path for renamed tools, README with setup and permissions.

## Best practices

### Naming and descriptions

- **Use consistent, specific, namespaced names:** `invoices_search`, `invoices_send_reminder`, `customers_get`. Verbs plus nouns, snake_case, no vague `do_action` or `query`.
- **Descriptions say what, when, and when not.** "Search invoices by status, customer or date range. Use before sending reminders to find targets. For one known invoice ID use `invoices_get`." 1–4 sentences, front-loaded.
- **Describe side effects explicitly** ("Sends an email to the customer; cannot be undone") and set tool annotations (`readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`) so clients can ask for confirmation.
- **Avoid overlapping tools.** Two tools that could both answer a request cause wrong choices; merge them or sharpen the boundaries.

### Input schemas

- **Tight JSON Schemas:** required vs optional explicit, `enum` for fixed values, formats (`date`, `email`, `uri`), min/max, sensible defaults.
- **Use unambiguous parameter names:** `customer_id` not `id`, `due_before` not `date`.
- **Describe each parameter with an example:** `"ISO 8601 date, e.g. 2026-12-01"`.
- **Accept human-friendly identifiers where possible** (email, name) and resolve them server-side, or provide a lookup tool.
- **Keep schemas flat;** deep nesting and polymorphic unions lead to malformed calls.

### Outputs

- **Return what the model needs to take the next step:** relevant fields, human-readable labels alongside IDs, no internal noise (raw blobs, base64, unused metadata).
- **Offer a `response_format` or `detail` parameter** (`concise` | `detailed`) to trade tokens for completeness.
- **Paginate and cap.** Default limits (e.g. 20–50 items), a `cursor` for the next page, and a summary line: "Showing 20 of 312 invoices; refine with `status` or use `cursor`".
- **Use structured content with an output schema** when clients consume results programmatically, plus a short text rendering.
- **Truncate large text** with a clear marker and a way to fetch more.

### Errors

- **Return tool execution errors as results with `isError: true`**, not protocol-level exceptions, so the model can read and recover.
- **Make messages actionable:** what was wrong, the accepted values, an example of a valid call. "`status` must be one of: draft, open, paid, void. Got 'unpaid' — did you mean 'open'?"
- **Distinguish retryable (rate limit, timeout — include retry-after) from non-retryable errors.**
- **Never leak secrets or stack traces** in error text.

### Security and auth

- **Least privilege.** Scope tokens to what the tools need; separate read-only and write servers or tools if risk differs.
- **Remote servers: OAuth 2.1 with PKCE** per the MCP authorization spec; validate token audience; never pass client tokens through to upstream APIs unvalidated (no token passthrough).
- **Validate and sanitize all inputs server-side** — the model's arguments are untrusted (prompt injection can steer them). Parameterize SQL, restrict file paths to allowed roots, allowlist URLs.
- **Treat returned content as potentially hostile to the client** (documents may contain injected instructions); label sources clearly.
- **Rate-limit, log every call** (tool, args hash, user, result status) and support audit.
- **Local stdio servers:** bind no network ports unnecessarily; read secrets from environment or OS keychain, never from tool arguments.

### Testing

- **Unit-test handlers** with valid, invalid and boundary inputs.
- **Use MCP Inspector** to list tools, check schemas and call them manually.
- **Run task-level evals with real models:** 20–50 scenarios; measure correct tool selection, argument validity, task success, calls per task and tokens returned. Iterate descriptions based on failures.

## Checklist

- [ ] Tools derived from user tasks; set is small and non-overlapping.
- [ ] Consistent namespaced snake_case names.
- [ ] Descriptions state what, when, when not, and side effects; annotations set.
- [ ] Schemas typed with enums, formats, required fields, examples.
- [ ] Outputs concise, paginated, capped, with stable IDs and next-step hints.
- [ ] Errors returned as `isError` results with actionable messages.
- [ ] Auth per MCP spec for remote servers; least-privilege scopes; no token passthrough.
- [ ] Inputs validated server-side; paths, SQL and URLs constrained.
- [ ] Logging, rate limits, audit trail.
- [ ] Tested with unit tests, MCP Inspector and real-model task evals.

## Examples

### Tool definition: before → after

Before:
```json
{"name": "get", "description": "Gets data", "inputSchema": {"type": "object", "properties": {"q": {"type": "string"}}}}
```

After:
```json
{
  "name": "invoices_search",
  "description": "Search invoices by status, customer and due date. Use to find invoices before sending reminders or summarizing receivables. For a single known invoice use invoices_get. Read-only.",
  "annotations": {"readOnlyHint": true},
  "inputSchema": {
    "type": "object",
    "properties": {
      "status": {"type": "string", "enum": ["draft", "open", "paid", "void"], "description": "Invoice status. Overdue invoices are 'open' with due_before set to today."},
      "customer_email": {"type": "string", "format": "email"},
      "due_before": {"type": "string", "format": "date", "description": "ISO date, e.g. 2026-12-01"},
      "limit": {"type": "integer", "minimum": 1, "maximum": 50, "default": 20},
      "cursor": {"type": "string", "description": "From next_cursor of a previous call"}
    },
    "additionalProperties": false
  }
}
```

Result shape: `{"invoices": [{"id": "inv_8231", "customer": "Acme SA", "amount": "€1,240.00", "due": "2026-11-15", "status": "open"}], "total": 312, "next_cursor": "c_20", "note": "Showing 20 of 312. Narrow with status or due_before."}`

### Actionable error

```json
{"isError": true, "content": [{"type": "text", "text": "due_before '15/11/2026' is not an ISO date. Use YYYY-MM-DD, e.g. 2026-11-15."}]}
```

## Anti-patterns

- ❌ One tool per REST endpoint (80 tools) → ✅ 5–15 task-level tools.
- ❌ `execute_sql(query)` on production with write access → ✅ specific read tools, or a read-only role with row limits and allowlisted tables.
- ❌ Returning 2 MB of JSON → ✅ selected fields, pagination, `detail` parameter.
- ❌ Throwing protocol errors for bad arguments → ✅ `isError` results the model can fix.
- ❌ Destructive tools with no annotation or description of side effects → ✅ `destructiveHint` plus explicit description so clients confirm.
- ❌ Forwarding the client's token straight to upstream APIs → ✅ validated, audience-bound tokens and server-side credentials with least privilege.

## Output format

When designing: a table of tools (name, purpose, key params, read/write, annotations), full JSON definitions for each tool, output and error shapes, transport and auth choice, security notes, and the test/eval plan. When reviewing: findings ordered by severity (security → misuse risk → token waste → naming polish), each with the fix.

## References

- Model Context Protocol specification (modelcontextprotocol.io), including the authorization and security best-practices sections
- Official MCP SDKs (TypeScript, Python) and MCP Inspector
- Anthropic, "Writing effective tools for agents"
- OWASP Top 10 for LLM Applications

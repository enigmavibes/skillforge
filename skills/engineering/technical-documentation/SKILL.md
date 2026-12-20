---
name: technical-documentation
description: Write technical documentation people actually use — a README that gets someone running in five minutes, docs-as-code workflows, the Diátaxis split into tutorials, how-to guides, reference and explanation, Architecture Decision Records, and runnable examples. Use when writing or improving a README, API docs, guides, ADRs, onboarding docs or a documentation site.
license: MIT
metadata:
  title: Technical Documentation
  topic: documentation
  tags: documentation, readme, diataxis, adr, docs-as-code, technical-writing, api-docs
  version: 1.0.0
  author: enigmavibes
---

# Technical Documentation

Documentation is a product with users, tasks and a failure rate. Most bad docs fail because they mix purposes — a tutorial that turns into a reference, a reference that lectures on design. Decide who reads the page and what they are trying to do, write only for that, keep it next to the code, and test it like code. A short, correct, findable page beats a long, stale one.

## When to use

- Writing or rewriting a README for a project, library, service or CLI.
- Structuring a documentation site or folder (`docs/`).
- Writing API reference, guides, onboarding material or runbooks.
- Recording an architecture or technology decision (ADR).
- Docs are outdated, hard to navigate, or nobody reads them.

## When not to use

- Code comments and naming inside source files → use `writing-clean-code`.
- Writing a commit message or PR description → use `git-workflow` / `code-review`.
- Designing the system the ADR will describe → use `system-design` first.
- Marketing copy or landing pages are a different genre.

## Workflow

1. **Identify the reader and their goal.** New user evaluating? Developer integrating? Operator at 3 a.m.? Contributor? One primary reader per page.
2. **Classify the page with Diátaxis:** tutorial (learning by doing), how-to (solving a specific task), reference (looking up facts), explanation (understanding why). Never mix two on one page; link instead.
3. **Outline before writing.** Headings first; each heading should answer a question the reader has.
4. **Write the minimum that works.** Start with a runnable example, then explain. Cut anything the reader doesn't need for their goal.
5. **Make every example runnable and tested.** Copy-paste from the doc into a clean environment must work.
6. **Review with a real reader** (ideally someone new) and watch where they get stuck.
7. **Ship with the code.** Docs change in the same PR as the behaviour they describe; CI checks links and examples.

## Best practices

### The README

- **Answer in the first screen:** what it is (one sentence), why it matters, and a quickstart that works in under 5 minutes.
- **Recommended structure:** Title + one-line description → badges (build, version, license — max ~5) → Features/why (3–6 bullets) → Quickstart (install + minimal usage) → Usage/examples → Configuration → Documentation link → Contributing → License.
- **Show, don't describe.** A 6-line code sample and its output beat three paragraphs.
- **State requirements explicitly:** supported OS, runtime versions (`Node ≥ 20`, `Python 3.11+`), external services.
- **Keep it a front door.** Move deep content to `docs/` and link to it; READMEs over ~300 lines stop being read.

### Diátaxis in practice

- **Tutorial:** a guaranteed-success lesson for beginners. Concrete steps, no choices, no edge cases, visible result at each step. "Build your first webhook in 10 minutes."
- **How-to guide:** a recipe for a competent user with a goal. Title starts with "How to…", assumes knowledge, covers real-world variations. "How to rotate API keys without downtime."
- **Reference:** accurate, complete, consistent, terse. Generated from code where possible (OpenAPI, TypeDoc, Sphinx autodoc, rustdoc, godoc). No tutorials inside.
- **Explanation:** context, design rationale, trade-offs, history. "Why we use event sourcing for orders."
- **Organize the nav by these four** (or per product area, each with the four), so readers know where to look.

### Docs as code

- **Store docs in the repo** as Markdown/MDX/AsciiDoc next to code; review them in PRs.
- **Build with a static site generator:** Docusaurus, MkDocs Material, Starlight, Sphinx, or mdBook.
- **Automate quality:** link checking (lychee), prose linting (Vale with a style guide), spell check, and doctests or extracted snippet tests so examples can't rot.
- **Add a "docs updated?" item to the PR template** and treat missing docs for user-visible changes as a blocking review comment.
- **Version docs with releases** when users run multiple versions.

### Architecture Decision Records

- **Write an ADR for any decision that is costly to reverse:** database choice, framework, service split, auth model, public API style.
- **Keep it short (1–2 pages)** with: Title, Status (proposed / accepted / superseded by ADR-NNN), Context (forces and constraints), Decision, Alternatives considered, Consequences (good and bad).
- **Store them in `docs/adr/NNNN-title.md`,** numbered, immutable once accepted — supersede rather than edit.
- **Record the why at the time,** including what you didn't know. Future readers need the constraints, not just the outcome.

### Writing style

- **Use second person and imperative:** "Run `make setup`", not "The user should then run…".
- **Front-load:** the most important word in a heading, the most important sentence in a paragraph.
- **Prefer short sentences (< 25 words), lists for steps, tables for comparisons.**
- **Be precise:** exact commands, exact versions, exact error messages (searchable). Define jargon once or link to a glossary.
- **Show expected output** after commands so readers know they succeeded.
- **Use admonitions sparingly** (Note / Warning) — if everything is a warning, nothing is.
- **Write for a global audience:** plain English, no idioms, alt text for images, diagrams as code (Mermaid) so they can be updated.

## Checklist

- [ ] Primary reader and their goal are clear for each page.
- [ ] Each page is one Diátaxis type; cross-links instead of mixing.
- [ ] README: one-line description, quickstart under 5 minutes, requirements, license.
- [ ] Every code example is complete, runnable and shows expected output.
- [ ] Reference generated from source where possible.
- [ ] Docs live in the repo and changed in the same PR as the code.
- [ ] Links and examples checked in CI.
- [ ] Costly decisions recorded as ADRs with alternatives and consequences.

## Examples

### README quickstart — before

```markdown
## Installation
Install the package using your favourite package manager. Then you will need
to configure it according to your needs, see the configuration section.
```

### After

````markdown
## Quickstart

Requires Node.js 20+.

```bash
npm install ratelimitr
```

```js
import { rateLimit } from "ratelimitr";

const limiter = rateLimit({ max: 100, windowMs: 60_000 });
app.use(limiter); // 101st request in a minute → 429 Too Many Requests
```
````

### ADR

```markdown
# ADR-0007: Use PostgreSQL for the orders service

Status: Accepted (2026-03-14)

## Context
Orders need multi-row transactions, ad-hoc reporting, and ~2k writes/s at peak.
The team runs Postgres already; nobody has DynamoDB operational experience.

## Decision
Use PostgreSQL 17 (managed), one database per service.

## Alternatives considered
- DynamoDB: scales further, but reporting needs an extra pipeline; no team experience.
- MongoDB: flexible schema not needed; weaker multi-document transactions story for us.

## Consequences
+ Transactions and SQL reporting out of the box.
− Vertical scaling limit; revisit sharding/partitioning above ~20k writes/s.
```

## Anti-patterns

- ❌ A wiki separate from the code that nobody updates → ✅ docs in the repo, reviewed in PRs.
- ❌ Tutorial that branches into every option → ✅ one happy path; options live in how-tos and reference.
- ❌ Hand-written API reference drifting from the code → ✅ generated from OpenAPI/docstrings.
- ❌ Screenshots of code or terminals → ✅ copyable text blocks.
- ❌ "Simply", "just", "obviously" → ✅ state the step; difficulty is the reader's call.
- ❌ Decisions living only in Slack threads → ✅ an ADR linked from the code.

## Output format

Produce the documentation itself in Markdown, ready to commit, with the target file path stated first (e.g. `README.md`, `docs/how-to/rotate-keys.md`, `docs/adr/0007-...md`). When auditing existing docs: classify each page by Diátaxis type, list the problems (mixed purpose, missing quickstart, untested examples, stale info) by impact, and propose a target structure as a file tree.

## References

- Diátaxis framework (Daniele Procida)
- Write the Docs: docs-as-code guidance
- Michael Nygard, "Documenting Architecture Decisions"
- Google developer documentation style guide

---
name: code-review
description: Review pull requests like a senior engineer — check correctness, security and design before style, write clear blocking vs non-blocking comments, keep PRs small and help authors prepare reviewable changes. Use when reviewing a PR or diff, asked "is this safe to merge?", setting review guidelines, or preparing your own PR for review.
license: MIT
metadata:
  title: Code Review
  topic: code-review
  tags: code-review, pull-requests, quality, collaboration, feedback, security
  version: 1.0.0
  author: enigmavibes
---

# Code Review

A code review exists to catch defects that are expensive later (bugs, security holes, bad design that will spread) and to share knowledge — not to impose personal taste. Review in priority order, label every comment by severity, and make it easy for the author to act. A good review is fast (under one business day), specific, and kind to the person while honest about the code.

## When to use

- Reviewing a pull request, merge request, patch or pasted diff.
- The user asks "is this safe to merge?", "anything wrong with this change?", "review my code".
- Writing or improving a team's review guidelines or PR template.
- Preparing your own change so reviewers can approve it quickly.

## When not to use

- Rewriting messy code yourself → use `writing-clean-code` or `safe-refactoring`.
- Hunting a specific bug with a known symptom → use `systematic-debugging`.
- Reviewing an architecture proposal before code exists → use `system-design`.
- Commit/branch mechanics → use `git-workflow`.

## Workflow

1. **Read the context first.** PR title, description, linked issue, and what problem it solves. If the "why" is missing, ask for it before reviewing lines.
2. **Check size and scope.** Over ~400 changed lines (excluding generated files/lockfiles) or mixing refactor + feature? Ask to split. Defect detection drops sharply beyond that size.
3. **Skim the whole diff once** to understand the shape: entry points, new modules, deleted code, migrations, config.
4. **Review in priority order** (see below): correctness → security → data & migrations → design → tests → readability → style.
5. **Run it when in doubt.** Check out the branch, run tests, try the edge case you suspect. Don't guess when you can verify.
6. **Write labelled comments.** Every comment states its severity and proposes a fix or asks a precise question.
7. **Summarize and decide.** Approve, approve with nits, or request changes — with a 2–4 line summary of the main concerns.

## Best practices

### What to check, by priority

1. **Correctness.** Does it do what the description says? Edge cases: empty, null, zero, one, many, max size, unicode, time zones, DST, concurrent calls, retries. Off-by-one in loops and pagination. Error paths actually handled.
2. **Security.** Untrusted input reaching SQL, shell, HTML, file paths, deserialization, redirects. AuthN/AuthZ checks on every new endpoint (can user A access user B's resource?). Secrets in code or logs. New dependencies: maintained, licensed, needed?
3. **Data and operations.** Migrations reversible and safe on a large table (no full-table lock, backfill separate from schema change). Backwards compatibility of APIs, events and stored formats. Feature flag or rollout plan for risky changes. Logs/metrics for the new path.
4. **Design.** Is the logic in the right layer/module? Does it duplicate something that exists? Will the abstraction survive the next likely requirement? Is the public API minimal?
5. **Tests.** Tests exist for new behaviour and the bug being fixed; they would fail without the change; they test behaviour not implementation (see `writing-good-tests`).
6. **Readability.** Names, function size, comments explaining why (see `writing-clean-code`).
7. **Style.** Only what the formatter/linter doesn't catch — and if it recurs, propose a lint rule instead of commenting.

### Writing comments

- **Label severity explicitly.** Use prefixes such as `blocking:`, `suggestion:`, `question:`, `nit:`, `praise:` (Conventional Comments style). Authors then know what must change before merge.
- **Comment on the code, not the person.** "This query runs once per item" — not "you wrote an N+1".
- **Explain why and propose a fix.** "blocking: `amount` comes from the request body, so a client can set a negative refund. Validate `amount > 0 && amount <= order.paid`."
- **Ask genuine questions** when unsure: "question: can `items` be empty here? If so `items[0]` throws."
- **Batch nits** and don't block on them. If more than ~5 nits, the formatter/linter config is the real fix.
- **Praise specific good decisions.** It reinforces patterns you want repeated.
- **Use suggestion blocks** (GitHub ```` ```suggestion ````) for small concrete fixes so the author applies them in one click.
- **Move long debates to a call.** After 2 back-and-forth rounds on one thread, talk synchronously and record the outcome in the PR.

### Speed and scope

- **Respond within one business day;** a first pass within a few hours is better. Slow reviews push people toward giant PRs.
- **Review max ~60–90 minutes at a time** and ~400 lines per session; attention drops after that.
- **Don't expand scope.** Unrelated improvements go in a follow-up issue, not a blocking comment.
- **Approve with nits** when only non-blocking comments remain; trust the author to address them.

### Author-side preparation

- **Keep PRs small and single-purpose:** ideally < 300 lines, one logical change. Separate pure refactors/renames from behaviour changes.
- **Write a useful description:** what, why, how to test, screenshots for UI, risks and rollout, linked issue.
- **Self-review the diff first** in the PR UI; remove debug prints, stray files and commented code.
- **Make CI green before requesting review.** Reviewers shouldn't find failures the pipeline would.
- **Annotate tricky spots** with your own PR comments to guide the reviewer.
- **Respond to every comment**: fixed (with commit), disagreed (with reason), or deferred (with issue link).

## Checklist

- [ ] I understand why this change exists and what it should do.
- [ ] Size is reviewable (or a split was requested).
- [ ] Edge cases and error paths are correct.
- [ ] No injection, missing authorization, secret leak or risky dependency.
- [ ] Migrations, API/event compatibility and rollout are safe.
- [ ] Design fits the codebase; no needless duplication or abstraction.
- [ ] Tests cover the new behaviour and would fail without the change.
- [ ] Every comment is labelled (blocking / suggestion / question / nit / praise).
- [ ] A clear decision and short summary were given.

## Examples

### Weak vs strong comments

```text
❌ "This is wrong."
✅ blocking: `findUser(id)` returns null for deleted users, and line 42
   dereferences it → 500 on /profile for deleted accounts. Return 404 when null?

❌ "Why didn't you use a map?"
✅ suggestion (non-blocking): `users.find()` inside the loop is O(n·m); with
   ~10k users per tenant this is ~100M comparisons. A `Map` by id built once
   makes it O(n+m).

✅ nit: `tmp` → `pendingInvoices` would read better.
✅ praise: nice idempotency key on the webhook handler — this will save us on retries.
```

### Review summary

```text
Request changes — 2 blocking issues:
1. Refund amount isn't validated (negative/over-refund possible) — refunds.ts:58.
2. Migration adds a NOT NULL column with a default on `orders` (40M rows) —
   split into add nullable → backfill in batches → add constraint.
Otherwise the design is clean and tests are good. 3 nits, non-blocking.
```

## Anti-patterns

- ❌ Rubber-stamp "LGTM" on a 2,000-line PR → ✅ ask to split, or review it in focused passes and say what you didn't cover.
- ❌ Bikeshedding formatting while missing an auth bug → ✅ follow the priority order; automate style.
- ❌ Unlabelled comments the author must guess about → ✅ explicit `blocking:` / `nit:` prefixes.
- ❌ "I'd have done it differently" blocks → ✅ block only for real defects or clear guideline violations.
- ❌ Reviewer rewriting the feature in comments → ✅ pair or open a follow-up.
- ❌ Author force-pushing a rewrite mid-review without notice → ✅ push fixup commits, squash at merge.

## Output format

When reviewing: start with a one-line verdict (Approve / Approve with nits / Request changes), then findings grouped by severity (Blocking → Suggestions → Questions → Nits → Praise). Each finding: `file:line`, the problem, why it matters, and the concrete fix (code snippet when short). End with what you did not check (e.g. "did not run the migration"). When preparing a PR: produce the description (What / Why / How to test / Risks) and a self-review checklist.

## References

- Google Engineering Practices: "How to do a code review" and "The CL author's guide"
- Conventional Comments specification
- SmartBear / Cisco study on lightweight code review (size and rate limits)
- OWASP Code Review Guide

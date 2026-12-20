---
name: security-code-review
description: Review a code diff or pull request for security vulnerabilities by tracing untrusted input to sensitive sinks, applying a checklist per vulnerability class, rating severity consistently and reporting actionable fixes with tests. Use when asked to security-review a PR, audit a module before release, check whether a change is safe to merge, or triage SAST findings.
license: MIT
metadata:
  title: Security Code Review
  topic: code-review
  tags: security, code-review, appsec, vulnerabilities, sast, owasp, pull-requests
  version: 1.0.0
  author: enigmavibes
---

# Security Code Review

Review code the way an attacker reads it, then report like a teammate. Start from where untrusted data enters, follow it to where it can do damage, and check that every step validates, authorizes and encodes correctly. Report only issues you can explain with a concrete path, rate them consistently, and give a fix the author can apply in the same PR. This skill is defensive: it is for reviewing code the user owns or is authorised to review.

## When to use

- A PR or diff needs a security pass before merge.
- Auditing a sensitive module (auth, payments, file handling, admin tools, multi-tenant data access) before a release.
- Triaging findings from Semgrep, CodeQL, SonarQube or a pentest report — real or false positive?
- A change touches authentication, authorization, crypto, deserialization, templates, subprocesses or outbound requests.

## When not to use

- Writing new code securely from scratch → `secure-coding`.
- Architecture-level "what could go wrong" before code exists → `threat-modeling`.
- Vulnerable third-party packages → `dependency-security`.
- Hard-coded credentials found during review → report here, remediate with `secrets-management`.

## Workflow

1. **Understand the change.** Read the PR description and linked issue. What feature, which users, what data? Note the language, framework and its built-in protections (ORM, auto-escaping, CSRF middleware).
2. **Map the attack surface in the diff:** new or modified routes, handlers, message consumers, CLI flags, file parsers, config, permissions, IaC, CI workflows.
3. **Trace sources to sinks.** Sources: request params/body/headers/cookies, uploaded files, webhooks, queue messages, DB fields originally from users, third-party API responses, environment. Sinks: SQL/NoSQL queries, HTML rendering, shell/process execution, filesystem paths, outbound URLs, redirects, deserializers, `eval`/template compilation, logs, crypto operations.
4. **Check controls on each path** against the class checklist below. Read surrounding code, not only the diff: a missing check is invisible in a diff.
5. **Confirm exploitability** by reasoning through the exact request that would trigger the issue (no need to build or run a weaponised exploit). Drop findings you cannot substantiate, or mark them as questions.
6. **Rate severity** (below) and **write the report** with fixes and suggested regression tests.
7. **Run tools as a complement:** Semgrep/CodeQL rules for the language, secret scanning, and the dependency scanner — but do not stop at tool output.

## Best practices

### Checklist by vulnerability class

- **Authorization (most impactful in APIs):** every new endpoint has an authn requirement; object-level checks scope queries to the caller/tenant; role checks happen server-side; no new admin action reachable by regular users; bulk/list endpoints filter by tenant; GraphQL resolvers and field-level access covered.
- **Authentication and sessions:** password hashing algorithm, token generation from a CSPRNG, constant-time comparison, session rotation at login, logout invalidates server-side, password reset tokens single-use and expiring, MFA not bypassable by alternative flows.
- **Injection:** SQL/NoSQL queries parameterised (watch for raw query helpers, string-built `ORDER BY`, `$where`); no shell with user input; LDAP/XPath; template injection (user input compiled as a template); header injection (CRLF in redirects/headers).
- **XSS and output handling:** raw HTML sinks (`innerHTML`, `dangerouslySetInnerHTML`, `v-html`, `|safe`, `html_safe`), user-controlled URLs in `href`/`src` (`javascript:` scheme), JSON embedded in HTML script tags, CSP changes.
- **SSRF and outbound calls:** user-controlled URLs or hostnames, redirects followed, internal IP ranges and cloud metadata reachable, webhook targets.
- **Files and paths:** path joins with user input without containment check, archive extraction (zip slip), upload type checks by extension only, files served inline from the app domain.
- **Deserialization and parsing:** `pickle`, Java native serialization, `yaml.load`, XML parsers with external entities enabled (XXE), prototype pollution via deep merge of user objects.
- **Crypto:** home-made schemes, ECB mode, static IVs/nonces, MD5/SHA-1 for security, JWT without algorithm pinning or signature verification, `verify=False` / disabled TLS checks.
- **Data exposure:** secrets in code or config, PII or tokens in logs, verbose errors, over-broad API responses (returning whole ORM objects), debug endpoints left enabled.
- **Business logic and races:** negative quantities, price or currency from the client, double-spend via concurrent requests (check-then-act without locking or idempotency keys), skipped workflow steps.
- **Infrastructure in the diff:** IaC opening `0.0.0.0/0`, public buckets, wildcard IAM, CI workflows with `pull_request_target`, unpinned actions, write-all tokens.

### Severity rating

| Severity | Typical criteria | Merge guidance |
|---|---|---|
| Critical | Unauthenticated RCE, auth bypass, cross-tenant data access at scale, leaked production secret | Block; fix now; consider incident process if already deployed |
| High | Authenticated injection, stored XSS in shared views, IDOR on sensitive data, SSRF to internal network | Block merge |
| Medium | Reflected XSS needing interaction, missing rate limit on login, info leak aiding further attack | Fix in this PR or a tracked follow-up within the sprint |
| Low | Missing hardening header, verbose error without sensitive data | Track; fix opportunistically |
| Info | Defence-in-depth suggestion, code smell with no current path | Optional |

Adjust by exposure (internet vs internal), required privileges, data sensitivity and existing compensating controls. Use CVSS 4.0 if the organisation requires a score.

### Reporting

- **One finding = location + class + exploit path + impact + fix + test.** Reference CWE IDs (e.g. CWE-639 for IDOR, CWE-89 for SQLi).
- **Describe the path, not a weapon:** "an authenticated user can change `:id` to another tenant's invoice ID and receive it" is enough.
- **Propose the smallest correct fix** in the codebase's own idiom, and a regression test that would fail before the fix.
- **Separate confirmed issues from questions** ("Is `getUser` already tenant-scoped? If not, this is High").
- **Acknowledge good security decisions** briefly — it reinforces patterns.
- **No noise:** style issues and speculative concerns without a path do not belong in a security review.

## Checklist

- [ ] PR intent, users, data sensitivity and framework protections understood.
- [ ] All new/changed entry points listed.
- [ ] Each source traced to each sink; surrounding code read where controls might live.
- [ ] Authorization verified for every endpoint and object access, including list/bulk.
- [ ] Injection, XSS, SSRF, path, deserialization, crypto, data exposure and logic classes checked.
- [ ] IaC/CI changes in the diff reviewed.
- [ ] Each finding substantiated with an exploit path; unverified concerns marked as questions.
- [ ] Severity assigned consistently; merge recommendation stated.
- [ ] Fixes and regression tests proposed.

## Examples

### Diff under review

```python
@app.get("/api/reports/<report_id>/download")
@login_required
def download(report_id):
    report = Report.query.get(report_id)
    path = os.path.join(REPORT_DIR, request.args["file"])
    return send_file(path)
```

### Report

**1. [High] IDOR — any logged-in user can download any report (CWE-639)**
`reports.py:4` loads the report by ID without checking ownership, and the result is not used to authorize the download. A user who changes `report_id` gets another tenant's report.
Fix: `report = Report.query.filter_by(id=report_id, org_id=current_user.org_id).first_or_404()`.
Test: user from org A requests org B's report → 404.

**2. [High] Path traversal in `file` parameter (CWE-22)**
`reports.py:5` joins a query parameter into a filesystem path; `file=../../etc/passwd` escapes `REPORT_DIR`. `os.path.join` also discards the base if the argument is absolute.
Fix: do not accept a filename from the client; serve `report.storage_path` from the authorized record. If a name is required, resolve it and verify it stays under `REPORT_DIR`.
Test: `file=../x` and `file=/etc/hosts` → 400.

**Verdict:** Request changes — two High findings block merge. Good: the route requires login and uses `send_file` rather than reading files manually.

## Anti-patterns

- ❌ Reviewing only the changed lines → ✅ read callers and callees where the control should live.
- ❌ Pasting raw scanner output as the review → ✅ triage each finding; drop false positives with a reason.
- ❌ "This might be vulnerable to injection" → ✅ the exact source, sink and request that demonstrate it.
- ❌ Rating everything Critical → ✅ consistent criteria tied to exposure and impact.
- ❌ Fix suggestions that block-list characters → ✅ structural fixes (parameterisation, ownership scoping, allow-lists).
- ❌ Including working exploit payloads in the PR thread → ✅ describe the path; keep proof-of-concept details private if needed.
- ❌ Mixing style nits into a security review → ✅ security-relevant findings only.

## Output format

Start with a one-line verdict (Approve / Approve with follow-ups / Request changes) and a count by severity. Then list findings ordered by severity, each with: title with severity and CWE, file:line, explanation of the path and impact, the fix as a code snippet, and a regression test idea. End with open questions and briefly noted good practices. Keep each finding under ~10 lines.

## References

- OWASP Code Review Guide, OWASP ASVS and OWASP Top 10
- CWE Top 25 and the CWE catalogue
- CVSS v4.0 specification (FIRST)
- Semgrep and CodeQL rule documentation for the target language

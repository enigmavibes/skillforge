---
name: Secure Coding Basics
slug: secure-coding-basics
domain: security
description: Avoid the most common application vulnerabilities.
keywords: security, owasp, vulnerability, appsec
models: all
version: 1.0.0
---

## When to use
Writing any code that handles input, auth or data.

## Practices
- Never trust input: validate and encode on output (prevents XSS/injection).
- Use parameterized queries — never string-concatenate SQL.
- Hash passwords with bcrypt/argon2; never roll your own crypto.
- Enforce authz on every request server-side; least privilege everywhere.
- Keep dependencies patched; keep secrets out of the repo.

## Pitfalls
- Trusting client-side validation; logging secrets; leaking stack traces to users.

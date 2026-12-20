# Security Policy

## Reporting a vulnerability

If you find a security issue, please **do not open a public issue**.
Instead, use GitHub's private vulnerability reporting:
**Security → Report a vulnerability** on this repository.

We aim to acknowledge reports within a few days.

## Scope

`skillforge` has **no runtime dependencies** and performs no network calls at
runtime: it reads local Markdown skill files and a local JSON index. The main
surface area is the CLI and the library API. Reports about parsing, path
handling, or the published package contents are in scope.

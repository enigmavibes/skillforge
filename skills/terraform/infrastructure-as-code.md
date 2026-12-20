---
name: Infrastructure as Code
slug: infrastructure-as-code
domain: terraform
description: Manage infrastructure safely with code.
keywords: terraform, iac, infrastructure, devops, cloud
models: all
version: 1.0.0
---

## Practices
- Keep state remote and locked; never edit infra by hand (avoid drift).
- Modularize; use variables and workspaces per environment.
- Always `plan` and review before `apply`; version everything in git.
- Least-privilege credentials; keep secrets out of state where possible.

## Pitfalls
- Local state in a team; manual console changes; giant unversioned configs.

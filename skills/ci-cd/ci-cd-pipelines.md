---
name: CI/CD Pipelines
slug: ci-cd-pipelines
domain: ci-cd
description: Automate build, test and deploy safely.
keywords: ci, cd, pipeline, automation, deploy
models: all
version: 1.0.0
---

## When to use
Setting up continuous integration/delivery.

## Practices
- Every push runs lint + tests; keep the pipeline under ~10 minutes.
- Build once, promote the same artifact through environments.
- Make deploys reversible (blue/green or canary) and observable.
- Store secrets in the CI secret store, never in the repo.
- Fail fast; cache dependencies to keep it quick.

## Pitfalls
- Flaky tests that erode trust; manual steps that get skipped.

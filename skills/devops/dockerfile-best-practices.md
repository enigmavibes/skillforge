---
name: Dockerfile Best Practices
slug: dockerfile-best-practices
domain: devops
description: Build small, fast, secure container images.
keywords: docker, dockerfile, container, image, devops
models: all
version: 1.0.0
---

## When to use
Containerizing an application.

## Practices
- Use multi-stage builds; ship only the runtime artifact.
- Pin base image versions; prefer slim/distroless.
- Order layers least→most changing; copy lockfiles and install deps before app code to cache.
- Run as a non-root user; add a `.dockerignore`.
- One process per container; use `HEALTHCHECK`.

## Pitfalls
- `latest` tags; secrets baked into layers; `apt-get` without cleanup.

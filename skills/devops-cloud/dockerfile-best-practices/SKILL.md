---
name: dockerfile-best-practices
description: Write and review Dockerfiles that produce small, fast-building, secure and reproducible container images. Use when creating or reviewing a Dockerfile, containerizing an application, shrinking an image, speeding up builds, or hardening a container for production.
license: MIT
metadata:
  title: Dockerfile Best Practices
  topic: docker
  tags: docker, dockerfile, containers, images, devops, security, multi-stage
  version: 1.0.0
  author: enigmavibes
---

# Dockerfile Best Practices

Produce production-grade container images: minimal size, cache-friendly layer order, no secrets baked in, non-root by default, pinned and reproducible. Every recommendation should be justified by its effect on size, build time, security or reliability.

## When to use

- Writing a new `Dockerfile` or `Containerfile` for any language/runtime.
- Reviewing or auditing an existing Dockerfile (PR review, security review).
- An image is too big, builds are slow, or the cache keeps invalidating.
- Preparing a container for production (hardening, health checks, signals).

## When not to use

- Orchestration concerns (Deployments, probes, resources) → use `kubernetes-deployments`.
- Pipeline design around the build → use `ci-cd-pipelines`.

## Workflow

1. **Identify the runtime and build steps.** Language, package manager and lockfile, build command, the artifact that actually runs (binary, `dist/`, jar, venv).
2. **Pick the base images.** A full SDK image for the build stage; the smallest viable runtime for the final stage (`distroless`, `-slim`, `alpine` only if musl is fine, `scratch` for static binaries). Pin a version tag, ideally a digest.
3. **Write a multi-stage build.** `builder` installs deps and builds; the final stage copies only the artifact.
4. **Order layers from least to most frequently changing.** Copy lockfiles → install deps → copy source → build.
5. **Harden.** Non-root `USER`, no secrets in layers, minimal packages, read-only friendly, `HEALTHCHECK` when the platform uses it.
6. **Verify.** Build it, check size (`docker image ls`), inspect layers (`docker history` / `dive`), scan (`docker scout cves` / `trivy image`), run it and confirm it starts as non-root and handles `SIGTERM`.

## Best practices

### Size

- **Multi-stage builds.** Ship the artifact, not the toolchain. Typical result: 1 GB → 50–150 MB.
- **Combine install and cleanup in one `RUN`.** `apt-get update && apt-get install -y --no-install-recommends … && rm -rf /var/lib/apt/lists/*` — a cleanup in a later layer does not shrink earlier ones.
- **Add a `.dockerignore`.** Exclude `.git`, `node_modules`, build outputs, `.env*`, test data. It speeds up context upload and prevents leaking files.
- **Install production dependencies only** in the final stage (`npm ci --omit=dev`, `pip install --no-cache-dir`, `go build` with `CGO_ENABLED=0` for static binaries).

### Build speed and caching

- **Copy dependency manifests before source.** `COPY package.json package-lock.json ./` then `RUN npm ci`, then `COPY . .` — source edits no longer reinstall dependencies.
- **Use BuildKit cache mounts** for package managers: `RUN --mount=type=cache,target=/root/.npm npm ci`.
- **Keep frequently changing instructions last** (`COPY . .`, build args such as commit SHA).

### Security

- **Never bake secrets.** No `ENV API_KEY=…`, no `COPY .env`. Use BuildKit secrets (`RUN --mount=type=secret,id=npmrc …`) at build time and runtime injection (env/secret store) at run time. `ARG` values are visible in image history.
- **Run as non-root.** Create a user (`useradd -r -u 10001 app`) or use the image's built-in one (`USER node`, distroless `nonroot`). Combine with `COPY --chown=`.
- **Pin versions.** `FROM node:22.11-bookworm-slim` (or `@sha256:…`), never `latest`. Rebuild regularly to pick up patches.
- **Minimize the attack surface.** No shells, compilers or package managers in the final image when you can avoid them; distroless is ideal.
- **Scan images in CI** and fail on high/critical CVEs with a fix available.

### Runtime correctness

- **Use exec-form `CMD`/`ENTRYPOINT`** (`CMD ["node", "server.js"]`) so the process is PID 1 and receives `SIGTERM`; shell form wraps it in `/bin/sh -c` and swallows signals.
- **Add an init when the app spawns children** (`docker run --init` or `tini`) to reap zombies.
- **One concern per container.** Don't run a supervisor with app + cron + nginx inside.
- **Declare the port with `EXPOSE`** and make the app listen on `0.0.0.0`.
- **`HEALTHCHECK`** if the platform uses Docker health (Compose/Swarm); Kubernetes uses its own probes.
- **Set `WORKDIR`** explicitly instead of `cd` in `RUN`.

## Checklist

- [ ] Multi-stage: final stage contains only the runtime artifact and its runtime deps.
- [ ] Base images pinned (version tag or digest), no `latest`.
- [ ] Lockfile copied and dependencies installed before `COPY . .`.
- [ ] `.dockerignore` present and excludes `.git`, deps folders, secrets, build output.
- [ ] No secrets in `ENV`, `ARG`, `COPY` or any layer.
- [ ] Final stage runs as a non-root `USER`.
- [ ] Exec-form `CMD`/`ENTRYPOINT`; app shuts down cleanly on `SIGTERM`.
- [ ] Package-manager caches removed in the same layer (or cache mounts used).
- [ ] Image scanned; size checked and reasonable for the runtime.

## Examples

### Before (Node.js, ~1.1 GB, root, cache-busting)

```dockerfile
FROM node:latest
COPY . /app
WORKDIR /app
RUN npm install
ENV API_KEY=sk_live_123
CMD npm start
```

### After (~140 MB, cached, non-root, no secrets)

```dockerfile
# syntax=docker/dockerfile:1.7
FROM node:22-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

FROM deps AS build
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-bookworm-slim AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

`API_KEY` is now injected at runtime (`docker run -e API_KEY=…` or the orchestrator's secret store).

### Static Go binary on scratch (~10 MB)

```dockerfile
FROM golang:1.23 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/app ./cmd/app

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /out/app /app
ENTRYPOINT ["/app"]
```

## Anti-patterns

- ❌ `FROM ubuntu` + installing the runtime by hand → ✅ official slim/distroless runtime image.
- ❌ `RUN apt-get update` in its own layer → ✅ `update && install && rm -rf lists` in one `RUN` (avoids stale caches and bloat).
- ❌ `COPY . .` before installing dependencies → ✅ copy manifests first so the dependency layer stays cached.
- ❌ `ADD https://…` for downloads → ✅ `curl` with checksum verification in a `RUN` (or `ADD --checksum=`).
- ❌ `CMD npm start` (shell form, npm as PID 1) → ✅ `CMD ["node", "server.js"]`.
- ❌ `chmod -R 777` to fix permissions → ✅ `COPY --chown` and a dedicated user.
- ❌ One image per environment with config baked in → ✅ one immutable image, configuration via environment at runtime.

## Output format

When writing a Dockerfile: give the complete file, a matching `.dockerignore`, then 3–6 bullets explaining the key decisions (base image, stages, caching, security). When reviewing: list findings ordered by severity (security → correctness → size → speed), each with the offending line and the fixed version.

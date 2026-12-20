---
name: ci-cd-pipelines
description: Design and review CI/CD pipelines that are fast, reliable and secure — build once and promote, aggressive caching, gated environments, safe deploy strategies and no long-lived secrets. Use when setting up GitHub Actions, GitLab CI or similar, speeding up a slow pipeline, fixing flaky builds, or designing how code reaches production.
license: MIT
metadata:
  title: CI/CD Pipelines
  topic: ci-cd
  tags: ci-cd, github-actions, gitlab-ci, deployment, devops, automation, testing
  version: 1.0.0
  author: enigmavibes
---

# CI/CD Pipelines

Build pipelines that give developers a trustworthy signal in under ~10 minutes and ship to production with one immutable artifact, promoted through environments, with automatic rollback paths. Optimize for feedback time, reliability (no flakes, no "retry until green") and supply-chain security.

## When to use

- Creating a pipeline for a new repository or service.
- CI is slow (>10–15 min), flaky, expensive or frequently "red for unrelated reasons".
- Designing environments, approvals and deployment strategies (rolling, blue/green, canary).
- Reviewing pipeline YAML for security (secrets, permissions, third-party actions).

## When not to use

- Writing the Dockerfile that CI builds → use `dockerfile-best-practices`.
- Kubernetes manifests being deployed → use `kubernetes-deployments`.
- Infrastructure code applied by the pipeline → use `terraform` (plan/apply discipline lives there).
- Handling a production outage caused by a deploy → use `incident-response`.

## Workflow

1. **Map the path to production.** Triggers (PR, merge to main, tag), stages, environments, who approves what, how rollback works today.
2. **Measure before optimizing.** Per-job duration over the last 50 runs, queue time, failure rate, and which failures were flakes vs real.
3. **Structure stages for fast feedback.** Lint/typecheck/unit tests in parallel first (< 5 min), then build artifact, then integration/e2e, then deploy.
4. **Build once, promote everywhere.** One versioned artifact (image digest, package) built from the commit; staging and production deploy that exact artifact with environment config injected.
5. **Add caching and parallelism.** Dependency caches keyed on lockfiles, build/layer caches, test sharding, path filters for monorepos.
6. **Secure it.** OIDC to clouds, least-privilege tokens, pinned actions, protected environments, artifact signing and SBOM.
7. **Choose the deploy strategy** and wire automated verification + rollback.
8. **Track pipeline health** (DORA metrics: deploy frequency, lead time, change failure rate, time to restore).

## Best practices

### Speed

- **Fail fast, cheap first.** Formatting, lint and typecheck before expensive suites; run independent jobs in parallel.
- **Cache dependencies keyed on the lockfile hash** (`actions/setup-node` with `cache: npm`, `actions/cache` with `hashFiles('**/package-lock.json')`). Restore keys allow partial hits.
- **Cache Docker layers** with BuildKit (`cache-from/cache-to: type=gha` or a registry cache).
- **Shard slow test suites** (`--shard=1/4`, Jest/Playwright/pytest-xdist) and run only affected projects in monorepos (Nx, Turborepo, Bazel, path filters).
- **Cancel superseded runs:** `concurrency: { group: ${{ github.workflow }}-${{ github.ref }}, cancel-in-progress: true }` for PRs (never for production deploys).
- **Target:** PR feedback ≤ 10 min, main-to-production ≤ 30 min.

### Reliability

- **Treat flaky tests as bugs.** Quarantine with an owner and a deadline; never paper over with blanket automatic retries. Track flake rate per test.
- **Make builds hermetic and reproducible:** pinned tool versions (`.nvmrc`, `.tool-versions`), lockfiles with `npm ci`/`pip install --require-hashes`, no network calls to live third parties in tests.
- **Ephemeral test dependencies** via service containers or Testcontainers, not a shared "CI database".
- **Keep main always deployable.** Required status checks and branch protection; merge queue for busy repos.

### Build once, promote

- **Tag artifacts with the commit SHA** (and semver on release); deploy by digest. Never rebuild per environment — you'd be shipping an untested binary.
- **Config is per environment, artifact is not.** Inject via env vars, secret stores, Helm values or Kustomize overlays.
- **Promotion is a metadata change** (GitOps PR bumping the digest, or a pipeline stage), auditable and revertible.

### Deploy strategies

- **Rolling** — default for stateless services; requires backward-compatible changes.
- **Blue/green** — instant switch and instant rollback; costs double capacity during the switch.
- **Canary** — 1% → 10% → 50% → 100% with automated analysis on error rate and latency (Argo Rollouts, Flagger, cloud-native traffic splitting).
- **Feature flags** decouple deploy from release; ship dark, enable gradually, kill switch without redeploying.
- **Database migrations use expand/contract:** add columns/tables first, deploy code that handles both, backfill, then remove old structures in a later release. Never couple a destructive migration with the deploy that needs it.

### Security

- **No long-lived cloud keys in CI.** Use OIDC federation (GitHub Actions → AWS/GCP/Azure) with roles scoped per repo and environment.
- **Least-privilege tokens:** `permissions: contents: read` at workflow level; grant `id-token: write`, `packages: write` only per job.
- **Pin third-party actions to a full commit SHA**, and keep them updated with Dependabot/Renovate.
- **Never run untrusted PR code with secrets.** Avoid `pull_request_target` + checkout of the PR head; forks get no secrets.
- **Protected environments** with required reviewers for production; secrets scoped to environments.
- **Supply chain:** generate an SBOM, sign images (Sigstore cosign), produce SLSA provenance, scan dependencies and images, fail on critical CVEs with fixes available.

## Checklist

- [ ] PR pipeline under ~10 minutes; slowest jobs identified and parallelized.
- [ ] Dependency and build caches keyed on lockfiles; superseded PR runs cancelled.
- [ ] One artifact per commit, identified by SHA/digest, promoted unchanged to every environment.
- [ ] Required checks + branch protection; main always deployable.
- [ ] Flaky tests tracked and quarantined, not retried silently.
- [ ] OIDC instead of static cloud keys; workflow `permissions` minimized; actions pinned by SHA.
- [ ] Production gated by protected environment; deploys serialized (no cancel-in-progress).
- [ ] Deploy strategy defined with health checks and an automated or one-command rollback.
- [ ] Migrations follow expand/contract.
- [ ] SBOM, image scanning and signing in place; DORA metrics tracked.

## Examples

### GitHub Actions: CI on PR, build once, promote by digest

```yaml
name: ci
on:
  pull_request:
  push: { branches: [main] }
permissions: { contents: read }
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}

jobs:
  test:
    runs-on: ubuntu-latest
    strategy: { matrix: { shard: [1, 2, 3, 4] } }
    steps:
      - uses: actions/checkout@<full-sha>
      - uses: actions/setup-node@<full-sha>
        with: { node-version-file: .nvmrc, cache: npm }
      - run: npm ci
      - run: npm run lint && npm run typecheck
        if: matrix.shard == 1
      - run: npx vitest run --shard=${{ matrix.shard }}/4

  build:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    permissions: { contents: read, packages: write, id-token: write }
    outputs:
      digest: ${{ steps.push.outputs.digest }}
    steps:
      - uses: actions/checkout@<full-sha>
      - uses: docker/setup-buildx-action@<full-sha>
      - uses: docker/login-action@<full-sha>
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
      - id: push
        uses: docker/build-push-action@<full-sha>
        with:
          push: true
          tags: ghcr.io/acme/api:${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max

  deploy-staging:
    needs: build
    environment: staging
    runs-on: ubuntu-latest
    permissions: { id-token: write, contents: read }
    steps:
      - run: ./deploy.sh staging ghcr.io/acme/api@${{ needs.build.outputs.digest }}

  deploy-production:
    needs: [build, deploy-staging]
    environment: production   # required reviewers + prod-scoped secrets
    concurrency: { group: deploy-production, cancel-in-progress: false }
    runs-on: ubuntu-latest
    permissions: { id-token: write, contents: read }
    steps:
      - run: ./deploy.sh production ghcr.io/acme/api@${{ needs.build.outputs.digest }}
```

### Slow pipeline diagnosis (worked)

Before: 28 min. Findings: `npm install` without cache (4 min), Docker build from scratch (7 min), e2e suite serial (14 min). Fixes: `npm ci` + lockfile cache (→ 40 s), BuildKit GHA cache (→ 1.5 min), Playwright sharded ×4 (→ 4 min). After: 8 min.

## Anti-patterns

- ❌ Rebuilding the image for each environment → ✅ build once, deploy the same digest everywhere.
- ❌ `retry: 3` on every test job → ✅ fix or quarantine flaky tests with an owner.
- ❌ `AWS_ACCESS_KEY_ID` stored as a repo secret → ✅ OIDC role assumption with short-lived credentials.
- ❌ `uses: some/action@main` → ✅ pin to a full commit SHA, update via bot.
- ❌ Deploying on Friday evening with manual SSH steps → ✅ automated, repeatable deploys any day, with rollback.
- ❌ One 40-minute serial job → ✅ parallel jobs, sharding and affected-only builds.
- ❌ Destructive migration in the same release as the code change → ✅ expand/contract over multiple releases.

## Output format

When designing: show the stage diagram (bullets or a small table: stage → jobs → gate), then the complete pipeline file, then bullets on caching, promotion, security and rollback. When reviewing: findings ordered by severity (secret exposure/permissions → correctness of promotion → reliability → speed), each with the offending snippet and the fix, plus an estimated time saving for speed items.

## References

- Accelerate / DORA State of DevOps reports
- Continuous Delivery (Humble & Farley)
- GitHub Actions security hardening guide
- SLSA framework and Sigstore documentation
- OpenSSF Scorecard

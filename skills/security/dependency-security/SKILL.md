---
name: dependency-security
description: Reduce software supply-chain risk with committed lockfiles, SCA vulnerability scanning, a steady update cadence, vetting of new packages, SBOM generation and pinned CI actions. Use when adding or updating dependencies, triaging a CVE alert, configuring Dependabot or Renovate, hardening CI pipelines, or producing an SBOM for customers or compliance.
license: MIT
metadata:
  title: Dependency Security
  topic: supply-chain
  tags: security, dependencies, supply-chain, sbom, sca, dependabot, lockfiles
  version: 1.0.0
  author: enigmavibes
---

# Dependency Security

Most of the code you ship is code you did not write. Keep that code known (lockfiles, SBOM), current (automated updates on a cadence), vetted (before it enters), scanned (SCA in CI) and unable to run surprises in your build (pinned actions, restricted install scripts, least-privilege CI tokens). Triage vulnerabilities by real exploitability, not by raw counts. This skill is defensive: it protects the user's own projects.

## When to use

- Adding a new library, framework, GitHub Action, base image or tool.
- Setting up or tuning Dependabot, Renovate, `npm audit`, `pip-audit`, `osv-scanner`, Snyk, Trivy or Grype.
- Triaging a vulnerability alert or a flood of them.
- Hardening CI/CD against supply-chain attacks (typosquats, compromised maintainers, malicious updates).
- Producing an SBOM or answering a customer's supply-chain questionnaire.

## When not to use

- Vulnerabilities in your own code → `secure-coding` / `security-code-review`.
- Tokens and credentials used by CI → `secrets-management`.
- Base image hardening details → `dockerfile-best-practices`.

## Workflow

1. **Make the dependency graph reproducible.** Commit the lockfile; install with the frozen command in CI (`npm ci`, `pnpm install --frozen-lockfile`, `uv sync --locked`, `poetry install --sync`, `go mod verify`, `cargo build --locked`, `bundle install --frozen`).
2. **Scan continuously.** SCA on every PR (fail on new high/critical with a fix available) plus a scheduled scan of the default branch, since new CVEs appear against old code.
3. **Automate updates** with Renovate or Dependabot: grouped minor/patch PRs weekly, majors individually, security updates immediately.
4. **Vet new dependencies** before the first `install` (criteria below).
5. **Harden the build:** pin actions by SHA, minimal `GITHUB_TOKEN` permissions, no secrets for PRs from forks, restrict lifecycle scripts.
6. **Generate an SBOM** per release (CycloneDX or SPDX) and attach provenance/signatures where the ecosystem supports it.
7. **Triage alerts** by reachability and exposure; document accepted risks with an expiry.

## Best practices

### Lockfiles and pinning

- **Applications: lock everything,** including transitive dependencies; review lockfile diffs in PRs for unexpected new packages or registry changes.
- **Libraries: declare compatible ranges** in the manifest, but still commit a lockfile for CI reproducibility.
- **Pin GitHub Actions to a full commit SHA** with a comment of the version (`uses: actions/checkout@<sha> # v4.2.2`); tags can be moved by a compromised maintainer. Renovate/Dependabot can update SHAs.
- **Pin container base images by digest** in production builds and let the bot bump them.
- **Use a private registry/proxy** (Artifactory, Nexus, GitHub Packages, CodeArtifact) and scope internal package names (`@org/…`) to prevent dependency confusion.

### Vetting a new dependency

- **Do you need it?** A 20-line utility is cheaper to own than a dependency tree.
- **Health signals:** recent releases, more than one active maintainer, issue response, download trend, OpenSSF Scorecard score, security policy present.
- **Footprint:** number of transitive dependencies, install scripts (`preinstall`/`postinstall`), native binaries, network access at install.
- **Name check:** exact spelling and publisher (typosquats like `reqeusts`, `colours`); prefer packages with provenance/trusted publishing.
- **License compatibility** with your distribution model (copyleft in proprietary products).
- **Record the decision** in the PR description for anything with broad access (auth, crypto, parsers, build plugins).

### Update cadence

- **Weekly grouped patch/minor updates, auto-merged when CI is green** for well-tested repos; this keeps the gap small so security fixes are trivial to take.
- **Majors monthly or quarterly,** each in its own PR with changelog review.
- **Security updates as soon as available,** outside the normal schedule.
- **Minimum release age** (e.g. Renovate `minimumReleaseAge: "3 days"`) for non-security updates, so malicious or broken releases get caught by the ecosystem first.
- **Remove unused dependencies** regularly (`depcheck`, `knip`, `deptry`, `cargo machete`).

### Vulnerability triage

- **Severity is an input, not the decision.** Ask: is the vulnerable function reachable from our code? Is the input attacker-controlled? Is it a dev-only dependency? Is there an exploit in CISA KEV or a high EPSS score?
- **Use reachability-aware tools** where available (`govulncheck`, `osv-scanner` with call analysis, commercial SCA) to cut noise.
- **SLA example:** critical and reachable → 72 hours; high → 14 days; medium → 30–60 days; low → next update cycle.
- **If no fix exists:** mitigate (config change, WAF rule, input validation), override the transitive version (`overrides`/`resolutions`, `constraints`), or replace the package; record a time-limited exception (VEX statement for customers).

### CI/CD hardening

- **Least-privilege tokens:** top-level `permissions: contents: read`, elevated per job only where needed.
- **Never run untrusted PR code with secrets:** avoid `pull_request_target` with checkout of the PR head; treat forks as untrusted.
- **Restrict install scripts:** `npm ci --ignore-scripts` where possible (allow-list packages that need them), pnpm's `onlyBuiltDependencies`.
- **Ephemeral, isolated runners** for release builds; artifact provenance with SLSA (e.g. GitHub artifact attestations, npm `--provenance`, Sigstore/cosign).
- **Protect the release path:** required reviews, protected branches and tags, environments with approval for publish.

### SBOM

- **Generate per build** with Syft, `cdxgen`, `cyclonedx-npm`, or the build tool's plugin; store it with the release artifact.
- **CycloneDX** for security use cases (VEX support), **SPDX** for license/compliance exchanges — both are accepted widely.
- **Scan the SBOM** (Grype, Dependency-Track) to answer "are we affected by CVE-X?" in minutes across all services.

## Checklist

- [ ] Lockfile committed; CI installs in frozen/locked mode.
- [ ] SCA on PRs and scheduled on the default branch; policy for failing builds defined.
- [ ] Renovate/Dependabot configured: grouped updates, security PRs immediate, minimum release age.
- [ ] New dependencies vetted (need, health, footprint, name, license).
- [ ] GitHub Actions pinned to SHAs; base images pinned by digest.
- [ ] Workflow `permissions` minimal; no secrets exposed to fork PRs.
- [ ] Install scripts restricted where the ecosystem allows.
- [ ] SBOM generated per release; provenance/signing enabled where supported.
- [ ] Vulnerability SLAs and exception process (with expiry) documented.

## Examples

### Renovate config

```json
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": ["config:recommended", "helpers:pinGitHubActionDigests"],
  "schedule": ["before 6am on monday"],
  "minimumReleaseAge": "3 days",
  "vulnerabilityAlerts": { "enabled": true, "schedule": ["at any time"], "minimumReleaseAge": null },
  "packageRules": [
    { "matchUpdateTypes": ["minor", "patch"], "groupName": "non-major dependencies", "automerge": true },
    { "matchUpdateTypes": ["major"], "dependencyDashboardApproval": true }
  ]
}
```

### Hardened workflow

```yaml
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2
      - uses: actions/setup-node@39370e3970a6d050c480ffad4ff0ed4d3fdee5af # v4.1.0
        with: { node-version: 22, cache: npm }
      - run: npm ci --ignore-scripts
      - run: npm audit --omit=dev --audit-level=high   # or osv-scanner / Trivy as a dedicated step
      - run: npm test
```

### Triage note (accepted risk)

> CVE-2026-XXXX in `xml-lib` 3.1 (high, CVSS 8.1). Vulnerable path: parsing XML with external entities. Our usage: only `serialize()` on trusted internal data; `parse()` is never called (verified with grep and reachability scan). Mitigation: none needed now. Upgrade blocked by a major API change; tracked in TICKET-123. Exception expires 2027-02-01.

## Anti-patterns

- ❌ `npm install` in CI (rewrites the lockfile) → ✅ `npm ci`.
- ❌ `uses: some/action@main` → ✅ pinned commit SHA plus version comment.
- ❌ Ignoring 300 alerts because there are 300 → ✅ triage by reachability, fix the top tier, automate the rest.
- ❌ Updating once a year in a big-bang PR → ✅ small weekly updates.
- ❌ `pull_request_target` checking out PR code with secrets → ✅ `pull_request` for untrusted code; secrets only in trusted contexts.
- ❌ Adding a package because it is the first search result → ✅ vet name, publisher, health and footprint.
- ❌ Unscoped internal package names on a public registry → ✅ scoped names and a registry proxy.

## Output format

For setup requests: give the config files (Renovate/Dependabot, workflow, scanner command) ready to commit, then a short policy summary (cadence, SLAs, failure threshold). For a vulnerability alert: report package and version, affected path, reachability verdict, exploit signals (KEV/EPSS), recommended action and deadline. For a new dependency: a short vetting table and a go/no-go recommendation with alternatives.

## References

- OpenSSF Scorecard and OpenSSF Concise Guide for Evaluating Open Source Software
- SLSA framework, Sigstore
- CycloneDX and SPDX specifications
- CISA KEV catalogue, FIRST EPSS, OSV.dev
- GitHub Actions security hardening guide

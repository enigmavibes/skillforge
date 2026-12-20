---
name: secrets-management
description: Keep API keys, passwords, tokens and certificates out of code and logs by using secret stores, short-lived credentials, rotation, scanning with gitleaks and a clear leaked-secret response. Use when adding credentials to an app or CI pipeline, setting up a vault or cloud secret manager, configuring secret scanning, or responding to a secret committed or exposed by mistake.
license: MIT
metadata:
  title: Secrets Management
  topic: secrets
  tags: security, secrets, vault, gitleaks, credentials, rotation, ci-cd
  version: 1.0.0
  author: enigmavibes
---

# Secrets Management

Treat every credential as radioactive: it never touches source control, images, logs or chat; it lives in a dedicated secret store; it is injected at runtime with the least privilege possible; it is short-lived or rotated on a schedule; and when one leaks, the response is fast and rehearsed — revoke first, investigate second. The best secret is the one that does not exist because workload identity replaced it.

## When to use

- An application or script needs an API key, database password, token, signing key or certificate.
- Setting up CI/CD credentials for deployments or package publishing.
- Choosing or configuring a secret store (Vault, AWS Secrets Manager, GCP Secret Manager, Azure Key Vault, Doppler, 1Password, Infisical).
- Adding secret scanning to repos and pipelines.
- A secret was committed, pasted, logged or otherwise exposed.

## When not to use

- Password hashing and session tokens inside your app → `secure-coding`.
- Encrypting personal data and retention policy → `privacy-by-design`.
- Credentials of third-party packages and supply-chain attacks → `dependency-security`.

## Workflow

1. **Inventory.** List every secret: what it grants, who/what uses it, where it is stored today, when it was last rotated, and its blast radius.
2. **Eliminate where possible.** Replace static keys with workload identity: cloud IAM roles for compute, OIDC federation from CI (GitHub Actions → AWS/GCP/Azure), managed identities, IAM database auth.
3. **Centralise the rest** in one secret store per environment, with access policies per service and audit logging.
4. **Inject at runtime** (env var from the orchestrator, mounted file, or SDK fetch at startup) — never at build time into images or bundles.
5. **Rotate** on a schedule appropriate to the risk, automating where the provider supports it; prefer dynamic credentials with a TTL.
6. **Detect** with pre-commit hooks, CI scanning and provider push protection; alert on secret access anomalies.
7. **Rehearse the leak runbook** so revoking and replacing any secret takes minutes, not days.

## Best practices

### Storage and access

- **Never commit secrets,** including in `.env` files, test fixtures, notebooks, Terraform state, Docker build args or mobile/front-end bundles (anything shipped to a client is public).
- **Commit a `.env.example`** with names and dummy values; add `.env*` (except the example) to `.gitignore`.
- **One identity per workload, one secret per purpose.** Do not share a single "admin" key across services; scope each to the minimum permissions and resources.
- **Separate environments:** production secrets are unreadable from staging and developer machines.
- **Audit access:** the store must log who read which secret and when; alert on reads from unusual identities.
- **Encrypt Terraform/Pulumi state and Kubernetes Secrets at rest** (KMS-backed), and restrict who can read them — base64 is not encryption.
- **For GitOps,** use External Secrets Operator, Sealed Secrets or SOPS with KMS/age rather than plaintext manifests.

### Short-lived over long-lived

- **CI/CD: use OIDC federation** instead of stored cloud keys; tokens last minutes and are scoped to the repo/branch/environment.
- **Dynamic database credentials** (Vault database engine, IAM auth) with TTLs of hours.
- **Personal access tokens:** fine-grained, expiring (≤ 90 days), scoped to specific repositories.
- **Rotation targets as a starting point:** high-privilege static keys every 30–90 days, others at least yearly, and immediately when a person with access leaves or on any suspicion.
- **Design for dual credentials** during rotation (two valid keys, switch consumers, revoke the old) so rotation causes no downtime.

### In code and at runtime

- **Read secrets once at startup into a typed config;** fail fast if missing; never fall back to a hard-coded default.
- **Never log secrets.** Redact known fields (`password`, `token`, `authorization`, `secret`, `api_key`) in loggers and error reporters; do not log full request headers.
- **Avoid passing secrets on the command line** (visible in `ps` and shell history); prefer files with `0600` permissions or env vars.
- **Keep secrets out of URLs** (they land in proxy logs, browser history and Referer headers).
- **Do not paste secrets into AI assistants, tickets or chat.** If one was pasted, treat it as leaked.

### Detection

- **Pre-commit:** `gitleaks protect --staged` (or `detect-secrets`, `trufflehog`) via pre-commit framework.
- **CI:** `gitleaks detect --redact` on every push and a scheduled full-history scan; fail the build on findings.
- **Platform:** enable GitHub secret scanning with push protection (or GitLab's equivalent); register custom patterns for internal token formats.
- **Use prefixed, recognisable token formats** for your own tokens (`acme_live_…`) so scanners can find them.

### Leaked-secret response

1. **Revoke or rotate immediately** at the provider — before cleaning Git history. Assume it was copied the moment it was pushed; bots scan public GitHub within minutes.
2. **Replace** the secret in the store and redeploy consumers.
3. **Investigate usage:** provider audit logs (CloudTrail, Stripe, GitHub audit log) from the exposure time onward.
4. **Clean up** history with `git filter-repo` or BFG if needed, and ask the platform to purge caches/forks for public repos — but this is hygiene, not remediation.
5. **Record and learn:** how it leaked, why scanning missed it, what prevents recurrence.

## Checklist

- [ ] Inventory of secrets with owner, scope, location and last rotation.
- [ ] No secrets in repo, history, images, client bundles, IaC state in plaintext or logs.
- [ ] Workload identity / OIDC used wherever the platform supports it.
- [ ] Remaining secrets in a managed store with per-service least-privilege access and audit logs.
- [ ] Secrets injected at runtime; app fails fast when one is missing.
- [ ] Rotation schedule defined and automated where possible; dual-key rotation supported.
- [ ] Pre-commit and CI scanning (gitleaks) plus platform push protection enabled.
- [ ] Logger redaction for sensitive fields.
- [ ] Leak runbook written and tested on one non-critical secret.

## Examples

### Before

```yaml
# .github/workflows/deploy.yml
env:
  AWS_ACCESS_KEY_ID: AKIA................
  AWS_SECRET_ACCESS_KEY: "hard-coded-secret-value"
steps:
  - run: aws s3 sync dist/ s3://my-site --delete
```

### After: OIDC federation, no stored cloud key

```yaml
permissions:
  id-token: write
  contents: read
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production          # requires approval, scopes the trust policy
    steps:
      - uses: actions/checkout@<pinned-sha>
      - uses: aws-actions/configure-aws-credentials@<pinned-sha>
        with:
          role-to-assume: arn:aws:iam::123456789012:role/gha-deploy-site
          aws-region: eu-west-1
      - run: aws s3 sync dist/ s3://my-site --delete
```

The IAM role's trust policy only accepts tokens whose `sub` is `repo:org/site:environment:production`.

### Startup config that fails fast (Node)

```js
const required = ['DATABASE_URL', 'STRIPE_API_KEY'];
const missing = required.filter((k) => !process.env[k]);
if (missing.length) {
  console.error(`missing required secrets: ${missing.join(', ')}`); // names only, never values
  process.exit(1);
}
export const config = Object.freeze({ databaseUrl: process.env.DATABASE_URL, stripeKey: process.env.STRIPE_API_KEY });
```

### Pre-commit hook

```yaml
# .pre-commit-config.yaml
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.21.2
    hooks:
      - id: gitleaks
```

## Anti-patterns

- ❌ Deleting the commit and force-pushing as the "fix" → ✅ revoke and rotate first; history cleanup is secondary.
- ❌ `API_KEY` baked into a Docker image or front-end bundle → ✅ runtime injection; backend proxy for client calls.
- ❌ One shared admin token used by every service → ✅ per-service, least-privilege identities.
- ❌ Long-lived cloud keys in CI → ✅ OIDC federation with scoped trust policies.
- ❌ Secrets in Kubernetes manifests as base64 in Git → ✅ External Secrets / SOPS with KMS.
- ❌ `console.log(req.headers)` → ✅ structured logging with redaction.
- ❌ Rotation that requires downtime, so it never happens → ✅ dual-credential rotation, automated.

## Output format

For design questions: recommend the storage and injection approach for the user's platform, list each secret with its replacement (identity or store path), scope, rotation period and owner, then give config snippets. For an active leak: lead with the ordered response steps and the exact provider actions (revoke, rotate, check logs), then the prevention steps. Never echo a secret value back, even partially beyond a short prefix.

## References

- OWASP Secrets Management Cheat Sheet
- NIST SP 800-57 (key management)
- HashiCorp Vault and cloud provider secret manager documentation
- GitHub documentation on OIDC for Actions and secret scanning; gitleaks documentation

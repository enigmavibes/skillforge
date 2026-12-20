---
name: terraform
description: Write and review Terraform/OpenTofu infrastructure code with remote locked state, reusable modules, clean environment separation, reviewed plans, drift detection and least-privilege credentials. Use when creating or refactoring Terraform, structuring modules and environments, reviewing a plan, fixing state issues, or wiring IaC into CI.
license: MIT
metadata:
  title: Terraform & Infrastructure as Code
  topic: terraform
  tags: terraform, opentofu, iac, infrastructure, devops, cloud, modules
  version: 1.0.0
  author: enigmavibes
---

# Terraform & Infrastructure as Code

Make infrastructure changes boring: every change is code, reviewed as a plan, applied by automation with short-lived credentials, against remote state that is locked and versioned. Small state files, small blast radius, explicit versions. Applies to Terraform and OpenTofu alike.

## When to use

- Starting a new Terraform/OpenTofu codebase or adding a new environment.
- Refactoring a monolithic root module, extracting modules, or moving resources between states.
- Reviewing a pull request or a `terraform plan` output.
- State problems: lock stuck, drift, resources created by hand, imports.
- Running IaC in CI/CD.

## When not to use

- Kubernetes workload manifests → use `kubernetes-deployments` (Terraform can install the cluster; leave app manifests to Helm/GitOps).
- General pipeline design → use `ci-cd-pipelines`.
- Deciding instance sizes or commitments for cost → use `cloud-cost-optimization`.

## Workflow

1. **Inventory.** Providers and versions, backends, how many state files, who/what runs `apply`, existing manual resources.
2. **Design the layout.** Root modules per environment × component (e.g., `envs/prod/network`, `envs/prod/app`), shared modules in `modules/`. Keep each state small enough that a plan runs in < 2 minutes.
3. **Configure remote state** with locking and versioning (S3 + native lockfile or DynamoDB, GCS, Azure Blob, Terraform Cloud/HCP, Spacelift, env0).
4. **Write modules** with a narrow interface: typed variables with validation, sensible defaults, outputs for what consumers need.
5. **Pin versions:** `required_version`, `required_providers` with `~>` constraints, commit `.terraform.lock.hcl`.
6. **Automate:** fmt/validate/lint/security scan on PR, plan posted as a PR comment, apply only from the main branch via CI with OIDC credentials.
7. **Review the plan**, especially destroys and replacements, before approving.
8. **Detect drift** on a schedule (`plan -detailed-exitcode`) and reconcile.

## Best practices

### State

- **Remote backend, locking, encryption, versioning.** S3 bucket with versioning + SSE-KMS + block public access; locking via `use_lockfile = true` (Terraform ≥ 1.10) or DynamoDB. State contains secrets in plaintext — restrict access tightly.
- **Split state by blast radius and change rate.** Network/IAM change rarely; app infra changes often. Never one state for the whole company.
- **Read other states via data sources or outputs** (`terraform_remote_state` sparingly, or better, SSM parameters/tags lookups) to avoid tight coupling.
- **Never edit state by hand.** Use `moved {}` blocks for refactors, `import {}` blocks for adoption, `removed {}` to forget, `terraform state mv/rm` only as a last resort with a backup.
- **`force-unlock` only after confirming** no apply is running (check CI).

### Code structure

- **Modules are for reuse and encapsulation, not for every resource.** A module wrapping a single resource with all arguments passed through adds no value.
- **Variables:** explicit `type`, `description`, `validation` blocks; `sensitive = true` for secrets; avoid giant `any` maps.
- **Use `for_each` over `count`** for collections, keyed by stable names — `count` index shifts destroy and recreate resources.
- **Environments:** prefer separate root directories (or Terragrunt/stacks) with per-env `tfvars` over CLI workspaces for strongly isolated envs; workspaces are fine for identical, ephemeral copies.
- **Tag everything** via provider `default_tags` (owner, env, service, cost-center).
- **Version modules** with Git tags or a registry; consumers pin `?ref=v1.4.0`.
- **No provisioners** except as last resort; use cloud-init, images (Packer) or configuration management.

### Plan review

- **Read the summary first:** `Plan: X to add, Y to change, Z to destroy.` Any destroy or `-/+ replace` in a stateful resource (database, bucket, volume, DNS zone) needs a written justification.
- **Look for "forces replacement"** annotations — renames, AZ changes, engine version changes.
- **Protect critical resources** with `lifecycle { prevent_destroy = true }` and cloud deletion protection.
- **Apply the saved plan** (`plan -out=tfplan` then `apply tfplan`) so what was reviewed is what runs.

### Security

- **CI applies with OIDC-federated roles**, separate plan (read-only) and apply (write) roles; humans have read-only by default and break-glass access for emergencies.
- **No secrets in code or tfvars.** Generate them (`random_password`) into a secret manager, or reference existing secrets via data sources; mark outputs `sensitive`.
- **Scan IaC:** `tflint`, `trivy config` (tfsec successor), `checkov`; policy-as-code with OPA/Conftest or Sentinel for guardrails (no public buckets, encryption required, allowed regions).

### Testing

- **Fast checks on every PR:** `terraform fmt -check`, `terraform validate`, `tflint`, security scan.
- **Module tests** with `terraform test` (`.tftest.hcl`) or Terratest for critical modules; spin up in a sandbox account and destroy.
- **Pre-commit hooks** (`pre-commit-terraform`) and `terraform-docs` to keep README inputs/outputs current.

## Checklist

- [ ] Remote backend with locking, encryption and versioning; state access restricted.
- [ ] State split by environment and component; plans run quickly.
- [ ] `required_version`, provider constraints, `.terraform.lock.hcl` committed.
- [ ] Variables typed, described, validated; secrets marked sensitive and not in code.
- [ ] `for_each` with stable keys; refactors use `moved` blocks.
- [ ] `default_tags` applied; naming convention consistent.
- [ ] fmt/validate/tflint/trivy-or-checkov in CI; plan posted on PR; apply from main only.
- [ ] Destroys/replacements reviewed; `prevent_destroy` on stateful resources.
- [ ] CI uses OIDC roles; no static keys.
- [ ] Scheduled drift detection.

## Examples

### Recommended layout

```text
infra/
  modules/
    vpc/            main.tf variables.tf outputs.tf versions.tf README.md
    service/
  envs/
    staging/
      network/      backend.tf main.tf terraform.tfvars
      app/
    prod/
      network/
      app/
```

### Before → After (module call)

```hcl
# Before: count index, no types, hardcoded secret
resource "aws_s3_bucket" "b" {
  count  = length(var.names)
  bucket = var.names[count.index]
}
variable "db_password" { default = "SuperSecret1" }
```

```hcl
# After
terraform {
  required_version = ">= 1.10"
  required_providers { aws = { source = "hashicorp/aws", version = "~> 5.80" } }
  backend "s3" {
    bucket       = "acme-tfstate-prod"
    key          = "app/terraform.tfstate"
    region       = "eu-west-1"
    encrypt      = true
    use_lockfile = true
  }
}

provider "aws" {
  region = "eu-west-1"
  default_tags { tags = { env = "prod", owner = "platform", managed_by = "terraform" } }
}

variable "buckets" {
  type        = set(string)
  description = "Bucket name suffixes to create."
  validation {
    condition     = alltrue([for b in var.buckets : can(regex("^[a-z0-9-]{3,40}$", b))])
    error_message = "Bucket suffixes must be 3-40 lowercase letters, digits or hyphens."
  }
}

resource "aws_s3_bucket" "this" {
  for_each = var.buckets
  bucket   = "acme-prod-${each.key}"
  lifecycle { prevent_destroy = true }
}

moved {
  from = aws_s3_bucket.b[0]
  to   = aws_s3_bucket.this["logs"]
}

resource "random_password" "db" {
  length  = 32
  special = true
}
resource "aws_secretsmanager_secret_version" "db" {
  secret_id     = aws_secretsmanager_secret.db.id
  secret_string = random_password.db.result
}
```

### CI commands

```bash
terraform fmt -check -recursive
terraform init -input=false
terraform validate
tflint --recursive
trivy config .
terraform plan -input=false -out=tfplan -detailed-exitcode   # exit 2 = changes
terraform show -no-color tfplan > plan.txt                    # post to PR
terraform apply -input=false tfplan                           # main branch only
```

## Anti-patterns

- ❌ Local state or state committed to Git → ✅ remote, locked, encrypted backend.
- ❌ One giant state for all environments → ✅ per env × component states.
- ❌ `count` over a list of names → ✅ `for_each` over a set/map with stable keys.
- ❌ `terraform apply` from laptops with admin keys → ✅ CI applies reviewed plans with OIDC roles.
- ❌ Clicking fixes in the console "just this once" → ✅ change code, or `import` and codify immediately.
- ❌ Unpinned providers and modules from `main` → ✅ version constraints, lockfile, tagged module refs.
- ❌ Approving a plan without reading destroys → ✅ explicit sign-off on every destroy/replace.

## Output format

When writing: show the directory layout, then the complete files (versions/backend, variables, main, outputs), then bullets explaining state split, security and how to apply. When reviewing code or a plan: findings ordered by severity (data loss/destroys → security → state/structure → style), each with the offending block and corrected HCL; for plans, list every destroy/replace with its cause.

## References

- Terraform and OpenTofu documentation (state, `moved`/`import` blocks, `terraform test`)
- HashiCorp Terraform style guide
- Terraform: Up & Running (Yevgeniy Brikman)
- CIS Benchmarks for the target cloud

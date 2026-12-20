---
name: cloud-cost-optimization
description: Find and cut cloud waste without hurting reliability — cost allocation via tagging, rightsizing, autoscaling and scheduling, commitments, storage tiering, egress reduction, and budgets with anomaly alerts. Use when a cloud bill is growing or surprising, preparing a FinOps review, choosing Savings Plans or reserved capacity, or designing cost-aware architecture.
license: MIT
metadata:
  title: Cloud Cost Optimization
  topic: finops
  tags: finops, cloud, cost, aws, gcp, azure, rightsizing, devops
  version: 1.0.0
  author: enigmavibes
---

# Cloud Cost Optimization

Lower the cloud bill by attacking the biggest line items first, with changes ranked by savings, effort and risk. Visibility comes before optimization: if spend can't be attributed to a team and a service, it can't be managed. Never trade away reliability or security silently — state the trade-off.

## When to use

- The bill jumped, keeps growing faster than usage, or nobody knows who owns half of it.
- Quarterly FinOps review, budget planning, or a "cut 20%" mandate.
- Deciding on Savings Plans, Reserved Instances, Committed Use Discounts or spot capacity.
- Designing a new system and estimating/controlling its run cost.

## When not to use

- Writing the IaC that applies the changes → use `terraform`.
- Kubernetes requests/limits and HPA tuning in detail → use `kubernetes-deployments`.
- Personal money management → use `personal-finance`.

## Workflow

1. **Get visibility.** Enable cost and usage exports (AWS CUR 2.0 / Data Exports, GCP billing export to BigQuery, Azure Cost Management exports). Group by service, account/project, region and tag. Normalize with FOCUS if multi-cloud.
2. **Find the top 5 line items.** In most bills 80% of spend sits in compute, databases, storage, data transfer and managed analytics. Work there first.
3. **Fix allocation.** Enforce mandatory tags (`owner`, `service`, `env`, `cost-center`); target > 90% of spend allocated. Show each team its own spend (showback).
4. **Remove waste** (fast, low-risk): idle resources, unattached volumes, old snapshots, orphaned IPs/load balancers, over-retained logs, non-prod running 24/7.
5. **Rightsize** using 2–4 weeks of p95 utilization; move to current-generation and ARM (Graviton/Axion/Cobalt) instances where compatible.
6. **Make capacity elastic:** autoscaling, scheduling non-prod, spot/preemptible for fault-tolerant work, serverless for spiky low-volume workloads.
7. **Commit on the stable baseline** only after steps 4–6, so you don't lock in waste.
8. **Guardrail:** budgets, anomaly detection, policies for new resources, unit-cost KPIs reviewed monthly.

## Best practices

### Visibility and allocation

- **Tag at creation, enforced by policy** (AWS tag policies + SCPs, Azure Policy, GCP labels via org policy or IaC `default_tags`). Untagged = unowned = first to be questioned.
- **Track unit economics:** cost per request, per customer, per GB processed. Absolute spend rising is fine if unit cost falls.
- **Separate accounts/projects per env and team** — the cleanest allocation boundary there is.

### Compute

- **Rightsize from p95, not average.** CPU p95 < 40% and memory p95 < 50% over 14+ days → drop one size. Use Compute Optimizer / GCP Recommender / Azure Advisor as input, not gospel.
- **Modern generations are cheaper per unit of work.** ARM instances often give 20–40% better price-performance; verify the stack runs on arm64.
- **Schedule non-production.** Running dev/staging 12h × 5 days instead of 24×7 saves ~65%.
- **Spot/preemptible** (60–90% off) for CI runners, batch, stateless workers and Kubernetes node pools with diversified instance types and graceful interruption handling. Never for single-instance stateful workloads.
- **Kubernetes:** pod requests drive node count. Over-requested pods are the main waste; use VPA recommendations, Karpenter/cluster autoscaler consolidation, and Kubecost/OpenCost for per-namespace cost.

### Commitments

- **Cover the steady baseline, not the peak.** Aim for 70–85% coverage of the always-on floor; leave the rest on-demand/spot.
- **Prefer flexible instruments** (AWS Compute Savings Plans, GCP flexible CUDs) over instance-specific reservations unless the workload is truly fixed.
- **1-year no-upfront** is the low-regret default; 3-year only for very stable, long-lived workloads.
- **Track utilization and coverage monthly;** unused commitment is pure waste.

### Storage and databases

- **Lifecycle policies:** S3 Intelligent-Tiering or rules to Infrequent Access → Glacier; GCS Autoclass; Azure cool/archive tiers. Mind minimum storage durations and retrieval fees.
- **Delete what nobody reads:** unattached EBS/disks, snapshots older than the retention policy, old AMIs/images, incomplete multipart uploads.
- **Move gp2 → gp3** (≈20% cheaper, IOPS decoupled from size).
- **Log retention:** 7–30 days hot, archive the rest to object storage; drop debug logs in production; sample high-volume traces.
- **Databases:** rightsize, use read replicas only if read, stop idle dev databases, consider serverless/auto-pause for intermittent use, and check provisioned IOPS you don't use.

### Network and egress

- **Egress and cross-AZ traffic are silent killers.** Use VPC endpoints/Private Service Connect for cloud APIs instead of NAT gateways (NAT data processing is charged per GB).
- **Keep chatty services in the same AZ** where availability allows; put a CDN in front of public assets; compress responses.
- **Check inter-region replication** — is it actually required?

### Guardrails

- **Budgets with alerts at 50/80/100% of forecast** per account and team, plus cost anomaly detection routed to the owning team's channel.
- **Policy-as-code** to block expensive mistakes (oversized instance types in dev, public IPs everywhere, missing tags).
- **Review monthly** with engineering owners: top movers, unit costs, commitment coverage/utilization, actions and owners.

## Checklist

- [ ] Cost export enabled and queryable; > 90% of spend allocated by tag/account.
- [ ] Top 5 cost drivers identified with owners.
- [ ] Idle and orphaned resources removed; snapshot/log retention enforced.
- [ ] Non-prod scheduled off-hours; spot used for fault-tolerant workloads.
- [ ] Rightsizing done from ≥14 days of p95 metrics; current-gen/ARM evaluated.
- [ ] Storage lifecycle policies and gp3 migration applied.
- [ ] NAT/egress/cross-AZ traffic reviewed; VPC endpoints and CDN where relevant.
- [ ] Commitments sized to baseline; coverage and utilization tracked.
- [ ] Budgets, anomaly alerts and unit-cost KPIs in place.

## Examples

### Prioritized savings plan (worked)

Monthly bill: $84k. Top items: EC2 $31k, RDS $14k, NAT Gateway $9k, S3 $8k, CloudWatch Logs $6k.

| # | Action | Est. monthly saving | Effort | Risk |
|---|--------|--------------------:|--------|------|
| 1 | Schedule dev/staging EC2 + RDS off nights/weekends | $7.5k | Low | Low |
| 2 | S3/ECR/DynamoDB gateway endpoints → bypass NAT | $5k | Low | Low |
| 3 | CloudWatch Logs retention 14 d + drop DEBUG in prod | $4k | Low | Low |
| 4 | Rightsize 40 over-provisioned EC2 (p95 CPU < 25%) | $6k | Medium | Medium |
| 5 | Migrate stateless fleet to Graviton | $4k | Medium | Medium |
| 6 | 1-yr Compute Savings Plan on remaining baseline | $5k | Low | Low (after 1–5) |

Total ≈ $31.5k/month (−37%), with commitments bought last so they cover the already-reduced baseline.

### Finding orphaned volumes (AWS CLI)

```bash
aws ec2 describe-volumes --filters Name=status,Values=available \
  --query 'Volumes[].{id:VolumeId,gb:Size,created:CreateTime}' --output table
```

## Anti-patterns

- ❌ Buying 3-year reservations before cleaning up → ✅ remove waste and rightsize first, then commit to the baseline.
- ❌ Optimizing a $200 line item while a $20k one is untouched → ✅ work the top of the bill first.
- ❌ Cost reviews run by finance alone → ✅ engineering owners see and act on their own spend.
- ❌ Spot for a single stateful database → ✅ spot for stateless, interruptible, diversified workloads.
- ❌ "Infinite" log and snapshot retention → ✅ explicit retention aligned with compliance needs.
- ❌ Cutting replicas or backups to save money without saying so → ✅ make reliability trade-offs explicit and approved.

## Output format

Present a prioritized table: action, estimated monthly saving (with the assumption behind it), effort, risk, owner. Then the quick wins to do this week, then structural changes, then guardrails. Always state which data the estimates are based on and what must be verified (e.g., arm64 compatibility, compliance retention rules) before acting.

## References

- FinOps Foundation Framework and FOCUS specification
- AWS Well-Architected Cost Optimization Pillar
- Google Cloud Architecture Framework: Cost optimization
- Azure Well-Architected Framework: Cost Optimization
- OpenCost project

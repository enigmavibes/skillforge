---
name: Cloud Cost Control
slug: cloud-cost-control
domain: cloud
description: Keep cloud bills predictable and low.
keywords: cloud, cost, aws, finops, optimization
models: all
version: 1.0.0
---

## When to use
Running anything on a pay-as-you-go cloud.

## Practices
- Tag resources by team/project; review the bill monthly by tag.
- Right-size compute; turn off non-prod at night; delete orphaned disks/IPs.
- Use autoscaling and spot/preemptible for fault-tolerant work.
- Commit (savings plans/reserved) only for steady baseline load.
- Set budget alerts before you need them.

## Pitfalls
- Data-egress surprises; over-provisioned "just in case" instances.

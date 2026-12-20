---
name: Kubernetes Deployments
slug: kubernetes-deployments
domain: kubernetes
description: Deploy resilient workloads on Kubernetes.
keywords: kubernetes, k8s, deployment, pod, devops
models: all
version: 1.0.0
---

## When to use
Running services on Kubernetes.

## Practices
- Set resource requests/limits on every container.
- Add liveness and readiness probes (they are different — readiness gates traffic).
- Use Deployments for stateless, StatefulSets for stateful; never bare Pods.
- Externalize config via ConfigMap/Secret; never hardcode.
- Set PodDisruptionBudgets and multiple replicas for availability.

## Pitfalls
- No limits → noisy-neighbour OOM; liveness probe that restarts a healthy-but-busy pod.

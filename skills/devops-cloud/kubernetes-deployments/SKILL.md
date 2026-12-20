---
name: kubernetes-deployments
description: Write and review Kubernetes workload manifests that roll out safely, scale predictably and run with least privilege. Use when creating or reviewing a Deployment, Service, HPA or PDB, setting requests/limits and probes, debugging failed rollouts, OOMKills or CrashLoopBackOff, or hardening pods for production.
license: MIT
metadata:
  title: Kubernetes Deployments
  topic: kubernetes
  tags: kubernetes, k8s, deployments, probes, autoscaling, devops, security
  version: 1.0.0
  author: enigmavibes
---

# Kubernetes Deployments

Produce Kubernetes manifests that survive node drains, bad releases and traffic spikes: honest resource requests, probes that mean something, zero-downtime rollouts, disruption budgets, autoscaling on real signals and a locked-down security context. Every field you set should change scheduling, availability or security in a way you can explain.

## When to use

- Writing a new `Deployment`/`StatefulSet` + `Service` (+ `HPA`, `PDB`, `ConfigMap`, `Secret`) for an app.
- Reviewing manifests, Helm charts or Kustomize overlays before they reach production.
- Diagnosing `CrashLoopBackOff`, `OOMKilled`, `Pending` pods, stuck rollouts or 502s during deploys.
- Tuning resources, autoscaling or rollout speed.

## When not to use

- Building the container image itself → use `dockerfile-best-practices`.
- Pipeline that builds and promotes the image → use `ci-cd-pipelines`.
- Provisioning the cluster, node pools or cloud IAM → use `terraform`.
- Dashboards, alerts and SLOs for the workload → use `observability`.

## Workflow

1. **Characterize the workload.** Stateless vs stateful, ports, startup time, memory profile, graceful shutdown time, external dependencies, expected traffic range.
2. **Set resources from data.** Use real usage (`kubectl top pod`, Prometheus `container_memory_working_set_bytes`, VPA in recommend mode). Requests ≈ p90–p95 steady usage; memory limit = request (or a modest headroom); CPU limit usually omitted.
3. **Define probes.** `startupProbe` for slow boots, `readinessProbe` for "can take traffic now", `livenessProbe` only for "stuck and needs a restart".
4. **Choose the rollout strategy.** `RollingUpdate` with `maxUnavailable: 0`, `maxSurge: 25%` for stateless services; Argo Rollouts/Flagger for canaries with automated analysis.
5. **Add availability guards.** ≥2 replicas (3 for critical), `PodDisruptionBudget`, topology spread across zones, graceful shutdown.
6. **Add scaling.** HPA on CPU or on a better signal (RPS, queue depth via KEDA). Set sane `minReplicas`/`maxReplicas`.
7. **Harden.** `securityContext`, dedicated `ServiceAccount` without auto-mounted token unless needed, NetworkPolicy, secrets from an external store.
8. **Verify.** `kubectl apply --dry-run=server`, `kubeconform`/`kube-linter`/`polaris`, then `kubectl rollout status`, watch events, and drain a node in staging to prove the PDB works.

## Best practices

### Resources

- **Always set requests.** The scheduler places pods by requests; without them you get noisy neighbors and unpredictable evictions (BestEffort QoS is evicted first).
- **Memory limit = memory request** for predictable behavior. Memory is not compressible: exceeding the limit means `OOMKilled`, and overcommitting memory leads to node-pressure evictions.
- **Prefer no CPU limit** (or a generous one) on latency-sensitive services. CFS throttling causes p99 spikes even when the node has idle CPU. Keep CPU requests accurate instead.
- **Match runtimes to limits.** JVM: `-XX:MaxRAMPercentage=75`; Node: `--max-old-space-size` ≈ 75% of the limit; Go: `GOMEMLIMIT` ≈ 90% of the limit; set `GOMAXPROCS` (automaxprocs) to the CPU allotment.
- **Enforce defaults per namespace** with `LimitRange` and `ResourceQuota` so forgotten fields don't become BestEffort pods.

### Probes

- **Readiness ≠ liveness.** Readiness may check critical dependencies briefly; liveness must check only the process itself. A liveness probe that pings the database restarts every pod when the DB blips — a self-inflicted outage.
- **Use `startupProbe` for slow starts** (`failureThreshold × periodSeconds` ≥ worst-case boot) instead of a huge `initialDelaySeconds` on liveness.
- **Keep probes cheap**: dedicated `/healthz` and `/readyz` endpoints, `timeoutSeconds: 1–3`, no heavy queries.
- **Don't add a liveness probe at all** if you can't define a "stuck" state; a crashing process is restarted anyway.

### Rollouts and shutdown

- **Zero-downtime settings:** `maxUnavailable: 0`, `maxSurge: 25%` (or 1), `minReadySeconds: 10`, `progressDeadlineSeconds: 600`, `revisionHistoryLimit: 5`.
- **Graceful termination:** handle `SIGTERM`, stop accepting, drain in-flight requests. Add a `preStop` sleep of 5–10 s so endpoints are removed from load balancers before the process stops. `terminationGracePeriodSeconds` > preStop + drain time.
- **Pin images by immutable tag or digest** (`app:1.42.0` or `@sha256:…`), never `latest`; `imagePullPolicy: IfNotPresent`.
- **Roll back fast:** `kubectl rollout undo deployment/<name>`, or revert in Git when using GitOps (Argo CD/Flux) — never hand-edit live objects under GitOps.

### Availability and scaling

- **`PodDisruptionBudget`** with `maxUnavailable: 1` (or `minAvailable` < replicas). A PDB with `minAvailable` equal to replicas blocks every node drain.
- **Spread across zones and nodes:** `topologySpreadConstraints` with `topology.kubernetes.io/zone`, `whenUnsatisfiable: ScheduleAnyway` for soft spreading.
- **HPA on the right signal.** CPU target 60–70% for CPU-bound services; requests/sec or queue lag (KEDA) for I/O-bound ones. Add `behavior.scaleDown.stabilizationWindowSeconds: 300` to stop flapping.
- **Don't set `spec.replicas` in Git when an HPA owns it** — every apply resets the scale.

### Configuration and secrets

- **ConfigMaps for config, Secrets for secrets, both injected at runtime.** One image for every environment.
- **Kubernetes Secrets are only base64.** Enable encryption at rest, restrict RBAC `get/list` on secrets, and prefer External Secrets Operator / Secrets Store CSI with a cloud secret manager or Vault. Never commit plain Secret manifests; use SOPS or Sealed Secrets if they must live in Git.
- **Trigger restarts on config change** via a checksum annotation (Helm) or a hashed ConfigMap name (Kustomize `configMapGenerator`).

### Security

- **Pod `securityContext`:** `runAsNonRoot: true`, `runAsUser: 10001`, `seccompProfile: RuntimeDefault`. Container: `allowPrivilegeEscalation: false`, `readOnlyRootFilesystem: true`, `capabilities.drop: ["ALL"]`.
- **Enforce Pod Security Standards** (`restricted` label on namespaces) or Kyverno/Gatekeeper policies.
- **`automountServiceAccountToken: false`** unless the pod calls the API; least-privilege RBAC otherwise; cloud access via workload identity (IRSA, GKE/AKS Workload Identity), not static keys.
- **Default-deny NetworkPolicy** per namespace, then allow only required flows.

## Checklist

- [ ] CPU and memory requests set from measured usage; memory limit set; QoS understood.
- [ ] Runtime heap/GC settings aligned with the memory limit.
- [ ] Readiness probe present; liveness does not depend on external services; startupProbe for slow boots.
- [ ] `maxUnavailable: 0`, preStop delay, `terminationGracePeriodSeconds` covers drain time; app handles `SIGTERM`.
- [ ] ≥2 replicas, PDB that still allows drains, zone topology spread.
- [ ] HPA with stabilization; `replicas` not managed in Git when HPA exists.
- [ ] Image pinned by version/digest; no `latest`.
- [ ] Non-root, read-only root FS, all capabilities dropped, seccomp RuntimeDefault.
- [ ] Secrets from a secret store, not plaintext in Git; SA token not mounted unless needed.
- [ ] Labels: `app.kubernetes.io/name`, `version`, `part-of`; manifests pass `kubeconform` and a policy linter.

## Examples

### Before (common review findings)

```yaml
spec:
  replicas: 1
  template:
    spec:
      containers:
        - name: api
          image: registry.example.com/api:latest
          livenessProbe:
            httpGet: { path: /health-with-db-check, port: 8080 }
          env:
            - name: DB_PASSWORD
              value: "hunter2"
```

Problems: single replica, `latest`, no requests (BestEffort), liveness depends on the DB, plaintext secret, root by default.

### After

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
  labels: { app.kubernetes.io/name: api }
spec:
  revisionHistoryLimit: 5
  minReadySeconds: 10
  strategy:
    type: RollingUpdate
    rollingUpdate: { maxUnavailable: 0, maxSurge: 25% }
  selector: { matchLabels: { app.kubernetes.io/name: api } }
  template:
    metadata: { labels: { app.kubernetes.io/name: api } }
    spec:
      automountServiceAccountToken: false
      terminationGracePeriodSeconds: 45
      securityContext: { runAsNonRoot: true, runAsUser: 10001, seccompProfile: { type: RuntimeDefault } }
      topologySpreadConstraints:
        - maxSkew: 1
          topologyKey: topology.kubernetes.io/zone
          whenUnsatisfiable: ScheduleAnyway
          labelSelector: { matchLabels: { app.kubernetes.io/name: api } }
      containers:
        - name: api
          image: registry.example.com/api:1.42.0
          ports: [{ containerPort: 8080 }]
          resources:
            requests: { cpu: 250m, memory: 384Mi }
            limits: { memory: 384Mi }
          startupProbe:   { httpGet: { path: /healthz, port: 8080 }, periodSeconds: 5, failureThreshold: 24 }
          readinessProbe: { httpGet: { path: /readyz, port: 8080 }, periodSeconds: 5, timeoutSeconds: 2 }
          livenessProbe:  { httpGet: { path: /healthz, port: 8080 }, periodSeconds: 10, failureThreshold: 3 }
          lifecycle: { preStop: { sleep: { seconds: 10 } } }
          envFrom: [{ secretRef: { name: api-secrets } }]   # synced by External Secrets
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities: { drop: ["ALL"] }
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata: { name: api }
spec:
  maxUnavailable: 1
  selector: { matchLabels: { app.kubernetes.io/name: api } }
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata: { name: api }
spec:
  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: api }
  minReplicas: 3
  maxReplicas: 20
  metrics:
    - type: Resource
      resource: { name: cpu, target: { type: Utilization, averageUtilization: 65 } }
  behavior:
    scaleDown: { stabilizationWindowSeconds: 300 }
```

(`preStop.sleep` needs Kubernetes ≥ 1.30; on older clusters use `exec: { command: ["sleep", "10"] }`.)

### Triage cheatsheet

- `OOMKilled` → raise memory request/limit or fix the leak; align heap flags.
- `CrashLoopBackOff` → `kubectl logs <pod> --previous`, check config/secrets and liveness timing.
- `Pending` → `kubectl describe pod` events: insufficient CPU/memory, taints, PVC zone mismatch.
- Rollout stuck → `kubectl rollout status`, readiness failing on new pods; `kubectl rollout undo`.

## Anti-patterns

- ❌ No requests "to let it use whatever it needs" → ✅ measured requests; BestEffort pods are evicted first.
- ❌ Liveness probe checking the database → ✅ liveness checks the process only; readiness handles dependencies.
- ❌ Tight CPU limits on a web API → ✅ accurate CPU requests, no or generous CPU limit.
- ❌ `replicas: 1` for a production service → ✅ ≥2–3 replicas with a PDB and zone spread.
- ❌ `kubectl edit` in production under GitOps → ✅ change Git, let the controller reconcile.
- ❌ Secrets in plain YAML in the repo → ✅ External Secrets / SOPS / Sealed Secrets.
- ❌ `privileged: true` or `hostPath` "to make it work" → ✅ find the specific capability or volume actually needed.

## Output format

When writing: provide complete manifests (Deployment, Service, PDB, HPA, and ConfigMap/ExternalSecret as relevant) in one YAML stream, then 4–8 bullets justifying resources, probes, rollout and security choices. When reviewing: findings ordered by severity (security → availability → correctness → efficiency), each with the offending field and a corrected snippet. Note any assumption about cluster version, ingress or secret tooling.

## References

- Kubernetes documentation (Workloads, Pod Security Standards, Disruptions)
- Kubernetes Production Best Practices (learnk8s)
- NSA/CISA Kubernetes Hardening Guide
- CIS Kubernetes Benchmark

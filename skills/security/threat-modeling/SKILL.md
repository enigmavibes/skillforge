---
name: threat-modeling
description: Run a practical threat model for a system or feature by drawing data-flow diagrams, marking trust boundaries, enumerating threats with STRIDE, ranking risk and producing a prioritised mitigations backlog. Use when designing a new system or feature, before a security review, after an architecture change, or when asked what could go wrong with a design.
license: MIT
metadata:
  title: Threat Modeling
  topic: threat-modeling
  tags: security, threat-modeling, stride, architecture, risk, data-flow, design-review
  version: 1.0.0
  author: enigmavibes
---

# Threat Modeling

Answer four questions systematically: What are we building? What can go wrong? What are we going to do about it? Did we do a good job? A good threat model is small, specific to the system, produced with the people who build it, and ends in tickets — not a 40-page document nobody reads. This skill is defensive: it identifies weaknesses so the team can mitigate them.

## When to use

- Designing a new service, feature, integration or data pipeline.
- Significant changes: new external interface, new data type (payments, health, children's data), new auth flow, moving to a new cloud or vendor.
- Preparing for a security review, pentest, compliance audit or customer security questionnaire.
- Someone asks "is this design secure?" or "what could go wrong?".

## When not to use

- Line-by-line review of a diff → `security-code-review`.
- Implementation-level fixes for known vulnerability classes → `secure-coding`.
- Personal-data compliance questions (lawful basis, retention) → `privacy-by-design` (combine with LINDDUN there).

## Workflow

1. **Scope.** One feature or service per session, with a clear boundary. Write a one-paragraph description, the assets (data, money, availability, reputation) and the attacker profiles that matter (anonymous internet user, authenticated customer, malicious tenant, insider, compromised dependency).
2. **Draw the data-flow diagram (DFD).** Elements: external entities (users, third parties), processes (services, functions), data stores (DBs, buckets, queues, caches), data flows (arrows, labelled with protocol and data). Use Mermaid, draw.io or Threat Dragon so it lives in the repo.
3. **Mark trust boundaries** wherever data crosses a change in privilege or control: internet → edge, edge → internal network, service → database, your account → vendor, user → admin, tenant A → tenant B.
4. **Enumerate threats with STRIDE per element and per flow crossing a boundary.** Ask each category's question explicitly (table below). Capture as "Attacker X can do Y to Z because W".
5. **Rate each threat** with a simple likelihood × impact scale (1–3 each → score 1–9) or CVSS-like factors; use existing controls to adjust likelihood.
6. **Decide a response for each:** mitigate, eliminate (remove the feature/data), transfer (vendor, insurance) or accept (with an owner and an expiry date).
7. **Turn mitigations into backlog items** with owner, priority and acceptance criteria; link them to the model.
8. **Validate and revisit:** confirm mitigations through tests or review; update the model whenever the DFD changes, at least once per major release.

## Best practices

### STRIDE questions

| Category | Property violated | Ask at each element/flow | Typical mitigations |
|---|---|---|---|
| **S**poofing | Authentication | Can someone pretend to be this user/service? | MFA/passkeys, mTLS, signed webhooks, workload identity |
| **T**ampering | Integrity | Can data be modified in transit or at rest? | TLS, HMAC/signatures, DB permissions, immutable logs |
| **R**epudiation | Non-repudiation | Could someone deny an action we can't prove? | Audit logs with actor, time, request ID; tamper-evident storage |
| **I**nformation disclosure | Confidentiality | Can data leak to the wrong party? | Authz checks, encryption, minimisation, error hygiene |
| **D**enial of service | Availability | Can someone exhaust or block this? | Rate limits, quotas, timeouts, autoscaling, queue backpressure |
| **E**levation of privilege | Authorization | Can someone gain rights they shouldn't have? | Least privilege, object-level authz, sandboxing, input validation |

### Running the session

- **Timebox to 60–90 minutes** with 3–6 people: an engineer who knows the code, an architect or tech lead, someone from security, product if business risk is involved.
- **Focus on boundary crossings first** — most real threats live where data enters a more trusted zone.
- **Be concrete.** "SQL injection in the search endpoint because sort column is interpolated" beats "injection attacks".
- **Include non-obvious actors:** CI/CD pipeline, third-party SDKs, support staff tools, backups, analytics exports, LLM tools with access to data.
- **Capture assumptions** ("the internal network is not trusted", "the payment provider validates card data") — wrong assumptions are a common root cause.

### Prioritisation

- **Score = likelihood × impact,** each 1 (low) to 3 (high). 7–9: fix before launch. 4–6: schedule within the next cycles. 1–3: accept or backlog with an owner.
- **Impact considers** data sensitivity and volume, financial loss, safety, legal exposure and blast radius (one tenant vs all).
- **Likelihood considers** exposure (internet vs internal), required privileges, attack complexity and existing controls.
- **Prefer eliminating over mitigating:** not storing a field, not exposing an endpoint, not granting a permission.

### Complementary techniques

- **Attack trees** for a single high-value goal ("take over an admin account").
- **LINDDUN** for privacy threats; **PASTA** when you need a risk-centric, business-aligned process; **MITRE ATT&CK** to sanity-check detection coverage for infrastructure.
- **Abuse cases** next to user stories: "As a malicious tenant, I want to read another tenant's invoices."

### Keeping it alive

- **Store the model next to the code** (`docs/threat-model.md` + DFD source) and review it in architecture PRs.
- **Trigger a refresh** when adding an external integration, a new data class, a new trust boundary or a new privileged role.

## Checklist

- [ ] Scope, assets and attacker profiles written down.
- [ ] DFD with external entities, processes, stores and labelled flows.
- [ ] Trust boundaries marked; every boundary-crossing flow analysed.
- [ ] STRIDE applied per element/flow; threats phrased as concrete sentences.
- [ ] Each threat scored (likelihood × impact) and assigned a response.
- [ ] Mitigations are backlog tickets with owners and acceptance criteria.
- [ ] Accepted risks have an owner and a review date.
- [ ] Assumptions documented; model stored in the repo with a refresh trigger.

## Examples

### Feature: "Users upload invoices (PDF), we extract totals with an OCR service"

DFD (Mermaid):

```mermaid
flowchart LR
  U[User browser] -- HTTPS upload --> API[Upload API]
  API -- put object --> S3[(Object storage)]
  API -- enqueue job --> Q[(Queue)]
  W[OCR worker] -- read job --> Q
  W -- fetch PDF --> S3
  W -- HTTPS --> V[Third-party OCR vendor]
  W -- write totals --> DB[(Postgres)]
  subgraph Internet
    U
  end
  subgraph VPC [Trust boundary: our VPC]
    API
    S3
    Q
    W
    DB
  end
```

Threats (excerpt):

| # | STRIDE | Threat | L | I | Score | Response |
|---|---|---|---|---|---|---|
| 1 | E | Malicious PDF exploits the parser in the OCR worker and reads other tenants' files | 2 | 3 | 6 | Sandbox worker (no network except vendor, read-only FS), per-tenant object prefixes with scoped credentials |
| 2 | I | Object storage keys are guessable; one user fetches another's invoice | 2 | 3 | 6 | Random object keys, private bucket, short-lived pre-signed URLs after authz check |
| 3 | D | Upload of 2 GB files or thousands of files exhausts workers | 3 | 2 | 6 | 10 MB limit, per-user rate limit, queue max depth with backpressure |
| 4 | I | Vendor retains invoice data beyond need | 2 | 2 | 4 | DPA with deletion terms, send only required pages, review vendor's retention |
| 5 | R | User disputes an uploaded invoice amount | 1 | 2 | 2 | Accept; audit log of uploads with user ID and hash |
| 6 | S | Forged job messages injected into the queue | 1 | 3 | 3 | Queue IAM restricted to API role; worker validates message schema |

Backlog: tickets for #1, #2, #3 before launch; #4 with legal/procurement; #5 accepted until Q3 review; #6 verified by IAM policy test.

## Anti-patterns

- ❌ A generic list of OWASP categories pasted as the "threat model" → ✅ threats specific to this DFD's elements and flows.
- ❌ Modelling the entire company in one session → ✅ one feature or service, iterate.
- ❌ Security team does it alone → ✅ build it with the engineers who own the system.
- ❌ Ending with a PDF → ✅ ending with prioritised tickets and owners.
- ❌ Every threat rated "high" → ✅ scored consistently so the top items stand out.
- ❌ Done once at project start → ✅ refreshed when the architecture changes.

## Output format

Produce: (1) a scope paragraph with assets and attacker profiles, (2) a Mermaid DFD with trust boundaries, (3) a threat table — ID, STRIDE category, concrete threat, affected element, likelihood, impact, score, response — sorted by score, (4) a mitigations backlog with owner placeholders and acceptance criteria, (5) assumptions and open questions. Keep it under two pages for a single feature.

## References

- Threat Modeling Manifesto
- "Threat Modeling: Designing for Security" by Adam Shostack
- OWASP Threat Modeling Cheat Sheet and OWASP Threat Dragon
- Microsoft STRIDE documentation, LINDDUN privacy framework, MITRE ATT&CK

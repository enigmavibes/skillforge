---
name: privacy-by-design
description: Build products that collect less personal data, use it only for stated purposes, honour consent, delete it on schedule, keep PII out of logs and support data-subject rights, with GDPR basics as general information. Use when designing features that touch personal data, adding analytics or tracking, writing retention rules, handling deletion requests, or reviewing logs and pipelines for PII.
license: MIT
metadata:
  title: Privacy by Design
  topic: privacy
  tags: privacy, gdpr, pii, data-minimization, consent, retention, security
  version: 1.0.0
  author: enigmavibes
---

# Privacy by Design

Treat personal data as a liability, not an asset: collect the minimum, know why you hold every field, protect it in proportion to its sensitivity, keep it only as long as needed, and make it easy for people to see, export and delete what you hold about them. Privacy is cheapest when it is a design constraint, and most expensive when it is retrofitted after a breach or a regulator's letter.

> General information, not legal advice. For lawful-basis decisions, international transfers, DPIAs on high-risk processing, children's data, health data, or any regulator contact, recommend the user involve a qualified privacy lawyer or their Data Protection Officer.

## When to use

- Designing a feature, form, data model or pipeline that touches personal data.
- Adding analytics, tracking pixels, session replay, third-party SDKs or AI features that see user content.
- Defining retention and deletion, or implementing account deletion and data export.
- Auditing logs, error trackers, data warehouses or backups for personal data.
- Preparing a record of processing, privacy notice inputs or a DPIA.

## When not to use

- Generic application vulnerabilities → `secure-coding`.
- System-wide security risk analysis → `threat-modeling` (run both for sensitive systems).
- Credential storage and rotation → `secrets-management`.

## Workflow

1. **Map the data.** For each personal-data field: source, purpose, lawful basis (if GDPR applies), where stored (including logs, caches, backups, warehouse, vendors), who can access it, retention period. A spreadsheet or `data-inventory.yaml` in the repo is enough to start.
2. **Minimise.** For every field ask: do we need it for the stated purpose? Can we use a coarser version (birth year instead of date, city instead of address, hash instead of email)? Can we compute it on the device instead?
3. **Classify sensitivity:** public, internal, personal, sensitive/special category (health, biometrics, religion, sexual orientation, precise location, financial, children's data, government IDs). Apply stronger controls as sensitivity rises.
4. **Design controls:** encryption at rest and in transit, field-level encryption or tokenisation for sensitive fields, role-based access with audit logs, pseudonymisation for analytics.
5. **Build consent and preference handling** where consent is the basis (marketing, non-essential cookies, tracking): granular, recorded, withdrawable as easily as given.
6. **Implement retention and deletion** as automated jobs, including derived copies.
7. **Support rights requests:** access/export, rectification, deletion, objection, within the statutory deadline (one month under GDPR, extendable in complex cases).
8. **Review vendors and transfers:** data processing agreements, sub-processors, where data is hosted.
9. **Run a DPIA** for high-risk processing (large-scale sensitive data, systematic monitoring, profiling with significant effects, new tech such as AI on personal data).

## Best practices

### Collection

- **Purpose before field.** No "might be useful later" collection; GDPR's purpose limitation and minimisation make that non-compliant as well as risky.
- **Make optional fields truly optional** and say why you ask for each one.
- **Default to the privacy-protective setting** (no public profile, no marketing opt-in pre-ticked, precise location off).
- **Avoid collecting government IDs, birth dates and exact location** unless legally or functionally required.

### Consent and transparency

- **Consent must be freely given, specific, informed and unambiguous:** no pre-ticked boxes, no bundling with terms of service, "Reject all" as prominent as "Accept all" for cookies.
- **Store consent records:** who, what purpose, which version of the text, when, how; and honour withdrawal immediately across systems.
- **Do not load non-essential trackers before consent** (check in the browser network tab, not just the banner UI).
- **Respect Global Privacy Control signals** where state laws require it (e.g. California).

### Logs, analytics and observability

- **Keep PII out of logs by default:** log user IDs (internal, opaque), not emails, names, IPs (or truncate/hash them), tokens, request bodies or full URLs with query strings.
- **Redact at the logger level** with an allow-list of fields, plus scrubbing rules in error trackers (Sentry `beforeSend`, data scrubbing settings).
- **Short retention for raw logs** (e.g. 14–30 days) and aggregate metrics for long-term trends.
- **Analytics on pseudonymous IDs,** IP anonymisation, no session replay on pages with sensitive input (mask all inputs by default).
- **Keep personal data out of non-production environments:** use synthetic or masked data for staging and tests.

### Retention and deletion

- **Every data store has a retention rule** tied to purpose: e.g. inactive accounts deleted after 24 months with notice, support tickets after 3 years, raw logs after 30 days, invoices kept for the legal accounting period.
- **Delete everywhere:** primary DB, search index, caches, warehouse, object storage, vendors (via API or DPA process). Backups expire naturally on their rotation schedule; document that and do not restore deleted users from backups.
- **Hard delete or irreversibly anonymise.** Soft-delete flags are not deletion; true anonymisation means re-identification is not reasonably possible, which is harder than removing names.
- **Crypto-shredding** (delete the per-user encryption key) for data spread across immutable stores.

### Access and security

- **Least privilege for people:** production data access is just-in-time, approved and audited; support tools show masked fields by default.
- **Encrypt sensitive fields at the application layer** where a database dump alone would be damaging.
- **Breach readiness:** know who decides, and that GDPR requires notifying the supervisory authority within 72 hours of becoming aware of a reportable breach.

### Regulatory landscape (general information)

- **GDPR/UK GDPR:** six lawful bases (consent, contract, legal obligation, vital interests, public task, legitimate interests); rights of access, rectification, erasure, restriction, portability, objection; records of processing; DPIAs; DPAs with processors.
- **US state laws** (CCPA/CPRA and others): notice at collection, right to know/delete/correct, opt-out of sale/sharing and targeted advertising.
- **Sector rules** may add requirements (health, finance, children — e.g. COPPA). This is where a professional should be involved.

## Checklist

- [ ] Data inventory: every personal field with purpose, basis, location, access, retention.
- [ ] Each field justified; coarser or derived alternatives considered.
- [ ] Sensitive categories identified with stronger controls.
- [ ] Consent granular, recorded with version, withdrawable; trackers blocked before consent.
- [ ] Logs and error trackers scrub PII by default; raw log retention ≤ 30 days unless justified.
- [ ] Retention jobs implemented for every store, including warehouse and vendors.
- [ ] Deletion and export flows tested end to end.
- [ ] Non-production environments use synthetic or masked data.
- [ ] Vendors have DPAs; transfer mechanisms documented.
- [ ] DPIA done (or explicitly ruled out) for high-risk processing; professional advice sought where needed.

## Examples

### Before: sign-up form and logging

```text
Fields: full name, email, phone, date of birth, home address, gender (required)
Log: INFO signup {"email":"ana@example.com","phone":"+33…","dob":"1990-04-12","ip":"203.0.113.7"}
Retention: forever
```

### After

```text
Fields: email (required, account), display name (optional), "I am over 16" checkbox (age gate)
Phone: asked only if the user enables SMS 2FA; address: asked at first physical order
Log: INFO signup {"user_id":"u_8f3c…","plan":"free","country":"FR"}
Retention: inactive accounts warned at 22 months, deleted at 24; logs 30 days
```

### Logger redaction (Python, structlog-style processor)

```python
SENSITIVE = {"email", "phone", "password", "token", "authorization", "address", "dob", "ip"}

def redact(_, __, event_dict):
    for key in list(event_dict):
        if key.lower() in SENSITIVE:
            event_dict[key] = "[REDACTED]"
    return event_dict
```

### Data inventory entry

```yaml
- field: users.email
  purpose: account login, transactional emails
  lawful_basis: contract
  stores: [postgres.users, sendgrid, warehouse.dim_users (hashed)]
  access: app service, support (masked), on-call (JIT)
  retention: account lifetime + 30 days
  sensitivity: personal
```

## Anti-patterns

- ❌ "Collect everything, decide later" → ✅ purpose first, minimum fields.
- ❌ Logging full request bodies "for debugging" → ✅ allow-listed fields, opaque IDs, short retention.
- ❌ Copying production DB to staging → ✅ synthetic or masked datasets.
- ❌ Cookie banner that sets trackers before a choice → ✅ load non-essential scripts only after opt-in.
- ❌ Soft-delete flag presented as deletion → ✅ hard delete or proper anonymisation across all stores.
- ❌ Hashing emails and calling it anonymous → ✅ treat it as pseudonymous personal data.
- ❌ Engineers self-certifying legal compliance → ✅ involve a DPO or privacy lawyer for legal calls.

## Output format

Start with the one-line not-legal-advice note. Then give: a data inventory table for the feature (field, purpose, sensitivity, retention, store), the top privacy risks with concrete design changes, implementation snippets (redaction, retention jobs, consent checks) where relevant, and a clear list of questions that need a lawyer or DPO.

## References

- GDPR (Regulation (EU) 2016/679), especially Articles 5, 6, 17, 25, 30, 33 and 35
- EDPB guidelines on Data Protection by Design and by Default, and on consent
- ISO/IEC 27701 and the NIST Privacy Framework
- "Privacy by Design: The 7 Foundational Principles" by Ann Cavoukian
- LINDDUN privacy threat modeling framework

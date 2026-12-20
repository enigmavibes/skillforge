---
name: secure-coding
description: Write application code that resists the OWASP Top 10 by validating input, encoding output, parameterising queries, enforcing authorization on every request, blocking SSRF and avoiding unsafe deserialization. Use when writing or hardening web APIs, handling user input, file uploads, outbound requests, authentication flows, or fixing a reported vulnerability.
license: MIT
metadata:
  title: Secure Coding
  topic: appsec
  tags: security, owasp, appsec, injection, xss, ssrf, authorization
  version: 1.0.0
  author: enigmavibes
---

# Secure Coding

Build software that is secure by construction: every input treated as hostile until validated, every output encoded for the context it lands in, every data access checked against the caller's permissions, and every dangerous primitive (string-built queries, shell commands, deserializers, outbound URLs) replaced by a safe API. This skill is strictly defensive — it helps developers prevent and fix vulnerabilities in their own code.

## When to use

- Writing endpoints, forms, file uploads, webhooks, or anything that accepts external input.
- Implementing authentication, sessions, password reset, or authorization rules.
- Code that makes outbound HTTP requests from user-supplied URLs.
- Fixing a finding from a pentest, scanner (SAST/DAST) or bug bounty report.
- Choosing secure defaults for a new service or framework setup.

## When not to use

- Reviewing an existing diff for vulnerabilities → `security-code-review`.
- System-level risk analysis before building → `threat-modeling`.
- API keys and credentials handling → `secrets-management`.
- Third-party package risk → `dependency-security`.
- Personal data handling and retention → `privacy-by-design`.

## Workflow

1. **List the inputs and sinks.** Inputs: query/body/headers/cookies, files, webhooks, queue messages, third-party API responses. Sinks: SQL, HTML, shell, filesystem paths, URLs fetched by the server, deserializers, logs, redirects.
2. **Validate at the boundary** with an allow-list schema (type, length, format, range) and reject on failure with a generic 400.
3. **Use safe APIs at each sink:** parameterised queries, auto-escaping templates, argument arrays instead of shells, path canonicalisation, URL allow-lists.
4. **Enforce authentication and authorization server-side** on every request, including object-level checks (does this user own this record?).
5. **Apply secure defaults:** security headers, cookie flags, TLS, rate limiting, generic error messages, structured security logging.
6. **Verify:** unit tests for authz denials and malicious inputs, SAST (Semgrep/CodeQL) in CI, DAST (OWASP ZAP) against staging.

## Best practices

### Broken access control (OWASP A01)

- **Deny by default.** Every route requires authentication unless explicitly marked public.
- **Check object ownership on every read/write:** `WHERE id = $1 AND tenant_id = $2`, not `WHERE id = $1`. IDOR is the most common serious bug in APIs.
- **Centralise authorization** in a policy layer (middleware, policy functions, OPA/Cedar) instead of scattered `if user.role == …`.
- **Never trust client-supplied roles, prices, user IDs or `isAdmin` flags.** Derive them from the session.
- **Protect against mass assignment:** bind request bodies to explicit DTOs, never directly to ORM models.

### Injection (A03)

- **Parameterise every query:** placeholders (`$1`, `?`, `:name`) or a query builder/ORM. Identifiers (column names for sorting) come from an allow-list map, never from input.
- **No shell for subprocesses:** `execFile('convert', [input, output])` / `subprocess.run([...], shell=False)`. If a shell is unavoidable, the input must match a strict allow-list.
- **Template engines with auto-escaping on;** avoid `innerHTML`, `dangerouslySetInnerHTML`, `v-html`, `|safe` with untrusted data. If HTML must be accepted, sanitise with DOMPurify or an equivalent allow-list sanitizer.
- **Encode for the context:** HTML body, attribute, JavaScript, URL and CSS each need different encoding. Add a strict Content-Security-Policy as defence in depth.

### Cryptographic and authentication failures (A02, A07)

- **Hash passwords with Argon2id** (or bcrypt cost ≥ 12, scrypt); never SHA-256/MD5, never encrypt passwords.
- **Use vetted libraries** (libsodium, the platform's crypto, your framework's auth). Never invent crypto or token formats.
- **Random tokens from a CSPRNG,** at least 128 bits (`crypto.randomBytes(32)`, `secrets.token_urlsafe(32)`); compare secrets in constant time.
- **Sessions:** cookies with `HttpOnly`, `Secure`, `SameSite=Lax` (or `Strict`), rotate the session ID at login, enforce idle and absolute timeouts.
- **Rate-limit and lock out progressively** on login, password reset and OTP endpoints; offer MFA (passkeys/WebAuthn preferred).
- **Same response for "unknown user" and "wrong password"** to avoid account enumeration.

### SSRF (A10)

- **Avoid fetching user-supplied URLs.** If required: allow-list schemes (`https`) and hosts, resolve DNS once and reject private, loopback, link-local and metadata ranges (`10/8`, `172.16/12`, `192.168/16`, `127/8`, `169.254/16`, `::1`, `fc00::/7`), then connect to the resolved IP to defeat DNS rebinding.
- **Disable redirects or re-validate each hop;** set short timeouts and response size limits.
- **Run fetchers in a network-isolated egress proxy** without access to internal services or cloud metadata (enforce IMDSv2 on AWS).

### Insecure deserialization and data integrity (A08)

- **Never deserialize untrusted data with native object serializers:** Java `ObjectInputStream`, Python `pickle`, PHP `unserialize`, .NET `BinaryFormatter`, YAML loaders that construct objects (`yaml.load` → `yaml.safe_load`).
- **Use data-only formats (JSON) plus schema validation.**
- **Sign anything you hand to the client and later trust** (HMAC with a server key), and verify JWTs with a pinned algorithm list — reject `alg: none`.

### Files, redirects and misconfiguration (A05)

- **File uploads:** check size, verify type by content (magic bytes) not extension, generate server-side names, store outside the web root or in object storage, serve with `Content-Disposition: attachment` and a separate domain.
- **Path traversal:** resolve the final path and verify it stays inside the base directory.
- **Open redirects:** redirect only to relative paths or allow-listed hosts.
- **Security headers:** `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `frame-ancestors` in CSP.
- **Errors:** generic messages to clients, detailed logs server-side; no stack traces in production responses.

### Logging and monitoring (A09)

- **Log security events:** logins, failures, authz denials, privilege changes, with user ID, IP and request ID — never passwords, tokens or full card numbers.
- **Alert on anomalies** (spikes in 401/403, many password resets) and keep logs tamper-resistant.

## Checklist

- [ ] Every input validated with an allow-list schema at the boundary.
- [ ] Every query parameterised; no string-built SQL, shell or LDAP.
- [ ] Output auto-escaped; no raw HTML sinks with untrusted data; CSP set.
- [ ] Authentication required by default; object-level authorization on every resource.
- [ ] Passwords hashed with Argon2id/bcrypt; tokens from a CSPRNG; secure cookie flags.
- [ ] No user-controlled URL fetched without allow-list, IP-range blocking and redirect control.
- [ ] No native deserialization of untrusted data; JWT algorithms pinned.
- [ ] Uploads validated by content, renamed, stored outside the web root.
- [ ] Security headers present; errors generic; security events logged without secrets.
- [ ] Tests cover denial cases and malicious inputs; SAST runs in CI.

## Examples

### Before: IDOR + SQL injection + mass assignment

```js
app.put('/api/invoices/:id', async (req, res) => {
  const rows = await db.query(`SELECT * FROM invoices WHERE id = ${req.params.id}`);
  Object.assign(rows[0], req.body);           // client can set "paid": true or "ownerId"
  await saveInvoice(rows[0]);
  res.json(rows[0]);
});
```

### After

```js
const UpdateInvoice = z.object({
  note: z.string().max(500),
  dueDate: z.string().date(),
}).strict();

app.put('/api/invoices/:id', requireAuth, async (req, res) => {
  const id = z.string().uuid().safeParse(req.params.id);
  const body = UpdateInvoice.safeParse(req.body);
  if (!id.success || !body.success) return res.status(400).json({ error: 'invalid request' });

  const { rows } = await db.query(
    'UPDATE invoices SET note = $1, due_date = $2 WHERE id = $3 AND owner_id = $4 RETURNING id, note, due_date',
    [body.data.note, body.data.dueDate, id.data, req.user.id],
  );
  if (rows.length === 0) return res.status(404).json({ error: 'not found' }); // same answer for "not yours"
  res.json(rows[0]);
});
```

### Path traversal guard (Python)

```python
from pathlib import Path

BASE = Path("/srv/app/uploads").resolve()

def safe_path(name: str) -> Path:
    candidate = (BASE / name).resolve()
    if not candidate.is_relative_to(BASE):
        raise PermissionError("path escapes upload directory")
    return candidate
```

## Anti-patterns

- ❌ Client-side validation only → ✅ validate on the server; client checks are UX.
- ❌ Block-listing `<script>` or `' OR 1=1` → ✅ allow-list validation plus safe sinks.
- ❌ `SELECT … WHERE id = ?` without an owner/tenant condition → ✅ scope every query to the caller.
- ❌ `subprocess.run(f"convert {name}", shell=True)` → ✅ argument list, `shell=False`.
- ❌ `pickle.loads(request.data)` → ✅ JSON plus schema validation.
- ❌ Detailed error "user not found" vs "wrong password" → ✅ one generic message.
- ❌ Rolling your own JWT or crypto → ✅ maintained libraries with pinned algorithms.

## Output format

When writing code: provide the secure implementation, then a short table of threats addressed (threat → control → where in the code). When fixing a finding: name the vulnerability class (with OWASP/CWE ID), explain the exploit path in one or two sentences without a weaponised payload, give the fix, and add a regression test. Flag anything that needs a broader design change.

## References

- OWASP Top 10 (2021, and the 2025 update), OWASP ASVS and OWASP Cheat Sheet Series
- CWE Top 25 Most Dangerous Software Weaknesses
- NIST SP 800-63B (authentication)
- Framework security guides (Django, Rails, Spring Security, Express)

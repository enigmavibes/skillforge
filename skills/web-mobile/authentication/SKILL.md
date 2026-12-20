---
name: authentication
description: Implement and review secure authentication and authorization - session vs token choice, OAuth 2.1 and OIDC flows with PKCE, passkeys, Argon2id password hashing, MFA, hardened cookies and per-resource authorization checks. Use when building login, sign-up, SSO or API auth, choosing an auth provider, or reviewing auth code for vulnerabilities.
license: MIT
metadata:
  title: Authentication & Authorization
  topic: authentication
  tags: authentication, authorization, oauth, oidc, passkeys, sessions, security
  version: 1.0.0
  author: enigmavibes
---

# Authentication & Authorization

Help the user ship login and access control that resist real attacks (credential stuffing, phishing, session theft, CSRF, IDOR) without inventing cryptography. Default to proven building blocks: a managed identity provider or a mature library, passkeys first, server-side sessions for browsers, short-lived tokens for APIs, and an authorization check on every resource access. This skill is defensive: it is about protecting the user's own systems.

## When to use

- Building sign-up, login, logout, password reset, email verification or MFA.
- Adding "Sign in with Google/Microsoft/Apple" or enterprise SSO (OIDC/SAML).
- Securing an API for a SPA, mobile app, or machine-to-machine clients.
- Choosing between sessions and JWTs, or between an IdP (Auth0, Clerk, Cognito, Keycloak, Entra ID, WorkOS) and a library (Auth.js, Better Auth, Lucia-style patterns, Spring Security, Devise).
- Reviewing auth code or investigating an account-takeover risk.

## When not to use

- General API conventions → `rest-api-design`; GraphQL field authorization patterns → `graphql-schema-design`.
- Broader threat modeling, secrets management or infrastructure hardening → use a security-domain skill.

## Workflow

1. **Clarify the context.** Clients (browser, native app, CLI, services), user types (consumers, B2B tenants, admins), compliance needs, existing IdP.
2. **Buy before build.** Recommend a managed IdP or a mature framework library unless there is a strong reason; hand-rolled auth is the top source of critical bugs.
3. **Pick the session model** using the decision rules below.
4. **Design the flows:** sign-up, verify, login (passkey → password+MFA fallback), recovery, logout everywhere, account deletion.
5. **Design authorization:** roles/permissions or relationship-based model; where checks run; tenant isolation.
6. **Harden:** cookies, rate limiting, breach checks, logging, alerts.
7. **Verify** against OWASP ASVS level 2 items and write tests for every authorization rule, including negative cases.

## Best practices

### Sessions vs tokens

- **Browser apps on your own domain: server-side sessions** in an `HttpOnly` cookie. Revocation is instant, nothing sensitive lives in JavaScript.
- **SPAs with a separate API: use the Backend-for-Frontend (BFF) pattern** — the BFF holds tokens server-side and gives the browser a session cookie. Never store access or refresh tokens in `localStorage`; any XSS steals them.
- **APIs consumed by third parties, mobile apps or services: OAuth 2.1 access tokens**, short-lived (5–15 min), audience-restricted, with refresh token rotation and reuse detection.
- **JWT validation must check** signature with a pinned algorithm (reject `alg: none`, no HS/RS confusion), `iss`, `aud`, `exp`, `nbf`; fetch keys from JWKS with caching. Remember JWTs cannot be revoked before expiry without a denylist.

### OAuth 2.1 and OIDC

- **Authorization Code + PKCE for every client**, including confidential ones. Implicit and Resource Owner Password flows are removed in OAuth 2.1.
- **Validate `state` (CSRF) and `nonce` (replay)**; use exact redirect URI matching.
- **Native apps** use the system browser (ASWebAuthenticationSession, Custom Tabs), never an embedded webview.
- **Machine-to-machine:** client credentials with private_key_jwt or mTLS over shared secrets when possible.
- **Request minimal scopes** and use the ID token only for identity, the access token only for APIs.

### Passkeys and passwords

- **Offer passkeys (WebAuthn) as the primary method** — phishing-resistant, no shared secret. Support conditional UI (`autocomplete="username webauthn"`) and keep at least one recovery path.
- **Passwords, if any:** minimum 8 characters (15 if single-factor), allow at least 64, all Unicode and paste; no composition rules or forced rotation (NIST SP 800-63B); check against breached-password lists (k-anonymity Have I Been Pwned API).
- **Hash with Argon2id** (e.g., m=19 MiB, t=2, p=1 minimum, tune to ~250–500 ms) or bcrypt cost ≥12 as fallback; never SHA-*, never encryption.
- **Generic errors:** "Email or password is incorrect" and identical timing for unknown accounts; same for reset requests.

### MFA and recovery

- **Prefer phishing-resistant factors:** passkeys/security keys > TOTP > push with number matching > SMS (last resort).
- **Require step-up re-authentication** for sensitive actions: changing email, password, MFA, payout details.
- **Recovery is the weakest link:** single-use reset tokens (≥128 bits, stored hashed, expire in ≤30 min), invalidate all sessions after a reset, notify the user on every security change.

### Cookies and session hygiene

- **Cookie flags:** `HttpOnly; Secure; SameSite=Lax` (or `Strict`), `Path=/`, prefix `__Host-` to lock the domain; set an absolute and idle timeout.
- **Regenerate the session ID on login and privilege change** (prevents fixation); destroy server-side on logout.
- **CSRF protection** for cookie-auth state changes: SameSite plus a synchronizer/double-submit token or checking `Origin`/`Sec-Fetch-Site`.
- **Rate-limit and throttle** login, OTP and reset endpoints per account and per IP; add bot detection on sign-up.

### Authorization

- **Deny by default and check on every request, server-side, per resource.** `GET /invoices/123` must verify the invoice belongs to the caller's tenant — the #1 API vulnerability (BOLA/IDOR).
- **Centralize policy** (a `can(user, action, resource)` function, or engines like OpenFGA/Cedar/OPA) instead of ad-hoc `if (user.isAdmin)` scattered around.
- **Scope every query by tenant** (row-level security in Postgres or enforced repository filters).
- **Log authentication events** (success, failure, MFA changes, lockouts) without secrets, and alert on anomalies.

## Checklist

- [ ] Managed IdP or mature library used; no custom crypto or token formats.
- [ ] No tokens in `localStorage`; browser auth uses `HttpOnly; Secure; SameSite` cookies (`__Host-` prefix).
- [ ] OAuth uses Authorization Code + PKCE with `state`/`nonce` and exact redirects.
- [ ] Passkeys offered; passwords hashed with Argon2id or bcrypt ≥12 and checked against breach lists.
- [ ] MFA available, step-up for sensitive changes, secure recovery flow.
- [ ] Session ID rotated on login; logout and "sign out everywhere" revoke server-side.
- [ ] Rate limits on login/OTP/reset; generic error messages.
- [ ] Every resource access checks ownership/tenant; negative authorization tests exist.
- [ ] JWT validation pins algorithm and checks iss/aud/exp.

## Examples

### Before: classic vulnerable setup

```js
// login
const user = await db.users.findOne({ email });
if (user.password === md5(req.body.password)) {
  const token = jwt.sign({ id: user.id, role: user.role }, 'secret');  // no exp, weak secret
  res.json({ token });                                                // stored in localStorage by the SPA
}
// read
app.get('/api/invoices/:id', auth, async (req, res) => res.json(await db.invoices.find(req.params.id))); // IDOR
```

### After

```js
// login (password fallback; passkeys preferred)
const user = await users.findByEmail(email);
const ok = user && await argon2.verify(user.passwordHash, password);
if (!ok) { await limiter.fail(email, req.ip); return res.status(401).json(problem('invalid_credentials')); }
if (user.mfaEnabled) return startMfaChallenge(req, res, user);
await req.session.regenerate();
req.session.userId = user.id;
// cookie: __Host-sid; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=28800

// read with object-level authorization
app.get('/api/invoices/:id', requireSession, async (req, res) => {
  const invoice = await invoices.findOne({ id: req.params.id, tenantId: req.user.tenantId });
  if (!invoice || !can(req.user, 'invoice:read', invoice)) return res.status(404).end();
  res.json(invoice);
});
```

## Anti-patterns

- ❌ Rolling your own password storage or token format → ✅ Argon2id + library sessions or an IdP.
- ❌ Access/refresh tokens in `localStorage` → ✅ `HttpOnly` cookie session or BFF.
- ❌ Long-lived JWTs (days) with no revocation → ✅ 5–15 min access tokens + rotating refresh tokens.
- ❌ Implicit flow / password grant → ✅ Authorization Code + PKCE.
- ❌ "User not found" vs "wrong password" messages → ✅ one generic message, equal timing.
- ❌ Authorization only in the UI or gateway → ✅ server-side per-object checks.
- ❌ SMS as the only MFA → ✅ passkeys or TOTP with SMS as fallback.
- ❌ Forced 90-day password rotation and complexity rules → ✅ length + breach check (NIST 800-63B).

## Output format

When designing: a short recommendation (IdP/library, session model) with reasons, sequence of each flow as numbered steps, cookie/token parameters, and the authorization model. When reviewing: findings ordered Critical → High → Medium with the vulnerable code, the attack it enables, and the fixed code. Recommend a professional security review or penetration test before launching anything handling payments, health data or many users.

## References

- OWASP ASVS 4.0/5.0, OWASP Authentication, Session Management and Password Storage Cheat Sheets
- OWASP API Security Top 10 (Broken Object Level Authorization)
- NIST SP 800-63B Digital Identity Guidelines
- OAuth 2.1 draft, OAuth 2.0 Security Best Current Practice (RFC 9700), OpenID Connect Core
- W3C WebAuthn Level 3, FIDO Alliance passkey guidance

---
name: Auth Done Right
slug: auth-done-right
domain: authentication
description: Authenticate and authorize users safely.
keywords: auth, authentication, jwt, oauth, session
models: all
version: 1.0.0
---

## Practices
- Use a vetted library/provider; don't build your own auth or crypto.
- Hash passwords with argon2/bcrypt; enforce MFA for sensitive accounts.
- Short-lived access tokens + rotating refresh tokens; store session cookies HttpOnly+Secure+SameSite.
- Check authorization on every request, server-side, per resource.

## Pitfalls
- JWTs in localStorage; trusting client roles; no token revocation path.

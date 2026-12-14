---
name: authentication
description: Implement secure sign-in, sessions, OAuth, and account lifecycle flows.
---

# Authentication and Sessions

## Inputs
Identity provider, application routes, exact production and preview domains, redirect configuration, session model, user roles, and acceptance criteria.

## Workflow
1. Separate authentication (who the user is) from authorization (what the user may do).
2. Use the provider's official SDK and current documentation; identify server-side and client-side responsibilities.
3. Register exact redirect and callback URIs for each required environment; avoid broad wildcard redirects unless the provider explicitly supports and the threat model permits them.
4. Validate OAuth state and PKCE where supported; validate issuer, audience, nonce, and token signature according to the protocol and provider.
5. Store sessions in secure, HttpOnly, SameSite cookies where appropriate; protect refresh tokens and rotate or revoke credentials safely.
6. Protect callbacks from CSRF, replay, open redirects, and account-linking confusion.
7. Enforce roles and resource ownership on the server for every protected operation.
8. Test sign-in, sign-out, refresh, expired/revoked sessions, denied consent, callback errors, multiple accounts, and account deletion.
9. Log security-relevant outcomes without recording passwords, authorization codes, access tokens, or secrets.

## Output contract
Provide an auth-flow diagram or sequence, provider configuration checklist, secure storage notes, regression tests, and unresolved risks.

## Quality and safety gate
Never expose client secrets or trust a client-supplied role. Do not weaken redirect validation to make an OAuth error disappear.

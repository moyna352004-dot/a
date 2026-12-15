---
name: authentication
description: Implement secure sign-in, sessions, OAuth callbacks, and account lifecycle flows.
---

# Authentication and Sessions

## Inputs
Identity provider, application routes, exact origins/callbacks, session model, user roles, data boundaries, and acceptance criteria.

## Workflow
1. Separate identity verification from authorization and resource ownership.
2. Use the provider's official SDK and current documentation; map browser, server, and provider responsibilities.
3. Allowlist exact callback origins and paths per environment; never use wildcard redirects to hide mismatch errors.
4. Use state and PKCE where supported; validate issuer, audience, nonce, signature, expiry, and token type as required.
5. Store sessions in secure HttpOnly cookies with deliberate Secure/SameSite settings; keep refresh tokens server-side and rotate/revoke them.
6. Protect callbacks against CSRF, replay, open redirects, session fixation, and unsafe account linking.
7. Enforce role and tenant/resource ownership on every server-side operation; deny by default.
8. Define logout, token revocation, account unlinking, account deletion, and session invalidation behavior.
9. Test denied consent, callback mismatch, invalid state, replay, expired/revoked sessions, cross-tenant access, multiple accounts, and deletion.
10. Log outcomes with correlation IDs while redacting passwords, codes, tokens, cookies, and secrets.

## Output contract
Auth flow, exact provider configuration, session/storage model, authorization matrix, threat matrix, negative/regression tests, and unresolved integration risks.

## Quality and safety gate
Never expose client secrets or weaken redirect validation. A callback allowlist unit test is not proof of a live OAuth integration.

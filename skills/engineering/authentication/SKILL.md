---
name: authentication
description: Implement secure sign-in, sessions, OAuth, and account lifecycle flows.
---

# Authentication and Sessions

## Inputs
Identity provider, application routes, exact production/preview domains, redirect configuration, session model, user roles, and acceptance criteria.

## Workflow
1. Separate authentication (identity) from authorization (permissions).
2. Use the provider's official SDK and current documentation; separate browser, server, and provider responsibilities.
3. Register exact redirect/callback URIs per environment; do not broaden redirects to hide mismatch errors.
4. Validate OAuth state and PKCE where supported; validate issuer, audience, nonce, signature, and token expiry as required by the provider.
5. Store sessions in secure HttpOnly cookies with appropriate SameSite/Secure settings; protect refresh tokens and rotate/revoke credentials.
6. Protect callbacks against CSRF, replay, open redirects, and account-linking confusion.
7. Enforce roles and resource ownership on the server for every protected operation; never trust client-supplied roles.
8. Test sign-in/out, refresh, expiry/revocation, denied consent, callback mismatch, multiple accounts, session fixation, and account deletion.
9. Log security outcomes with correlation IDs while redacting passwords, codes, tokens, cookies, and secrets.

## Output contract
Auth sequence/diagram, exact provider configuration checklist, secure storage notes, threat cases, regression tests, and unresolved risks.

## Quality and safety gate
Never expose client secrets or weaken redirect validation. Treat OAuth callback URLs and logs as sensitive operational data.

---
name: authentication
description: Implement secure sign-in, sessions, OAuth, and account lifecycle flows.
---

# Authentication and Sessions

## Inputs
identity provider, app routes, redirect domains, roles.

## Workflow
1. 1.
2. Separate authentication from authorization.
3. 2.
4. Use official SDKs and current docs.
5. 3.
6. Validate exact redirect URIs and OAuth state.
7. 4.
8. Store sessions securely and rotate/revoke tokens appropriately.
9. 5.
10. Protect callbacks from CSRF and replay.
11. 6.
12. Enforce roles server-side.
13. 7.
14. Test sign-in, sign-out, refresh, expired sessions, and account deletion..

## Output contract
Auth flow diagram, configuration checklist, and regression tests.

## Quality and safety gate
Never expose client secrets or trust a client-supplied role.

---
name: api-integration
description: Connect third-party APIs with secure credentials and resilient failure handling.
---

# External API Integration

## Inputs
Current provider documentation, OAuth/API scopes, endpoints, quotas, data flow, webhook requirements, environment, and data classification.

## Workflow
1. Confirm the official API and current version. Record relevant documentation links, deprecations, quotas, and terms.
2. Map the user workflow to provider endpoints, data fields, ownership, and direction of data transfer.
3. Request the minimum OAuth scopes or API permissions needed; document why each permission is required.
4. Keep credentials server-side in a secret manager or protected environment variables. Define rotation and revocation procedures.
5. Validate redirect URIs, OAuth state/PKCE where applicable, token expiry/refresh, and callback ownership.
6. Verify webhook signatures and replay protection before trusting incoming events.
7. Handle pagination, rate limits, timeouts, retries with backoff, provider outages, and partial responses.
8. Make write operations idempotent where possible; define duplicate prevention and reconciliation for uncertain outcomes.
9. Add safe fixtures/mocks for tests and clearly distinguish mocked tests from live provider verification.
10. Document disconnect, token revocation, data deletion, monitoring, and support diagnostics.

## Output contract
Integration design with provider/API version, endpoint and scope map, data flow, required environment variables, auth/callback design, failure modes, tests, rollout steps, and disconnect/revocation procedure.

## Quality and safety gate
Never scrape when an official API is required or available. Do not commit credentials or log tokens. Do not claim live integration works based only on mocked tests.

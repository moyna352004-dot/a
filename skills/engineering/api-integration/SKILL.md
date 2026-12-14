---
name: api-integration
description: Connect third-party APIs with secure credentials and resilient failure handling.
---

# External API Integration

## Inputs
provider docs, scopes, endpoints, quotas, data flow.

## Workflow
1. 1.
2. Read current official docs.
3. 2.
4. Request minimum scopes.
5. 3.
6. Store credentials server-side.
7. 4.
8. Validate webhook signatures.
9. 5.
10. Handle pagination, rate limits, timeouts, retries, and provider outages.
11. 6.
12. Make writes idempotent where possible.
13. 7.
14. Document disconnect and token revocation..

## Output contract
Integration design, required env vars, tests, and failure modes.

## Quality and safety gate
Never scrape when an official API is required or available; do not commit credentials.

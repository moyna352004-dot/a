---
name: api-integration
description: Connect third-party APIs with secure credentials and resilient failure handling.
---

# External API Integration

## Inputs
provider docs, scopes, endpoints, quotas, data flow.

## Workflow
1. Read current official docs.

2. Request minimum scopes.

3. Store credentials server-side.

4. Validate webhook signatures.

5. Handle pagination, rate limits, timeouts, retries, and provider outages.

6. Make writes idempotent where possible.

7. Document disconnect and token revocation.

## Output contract
Integration design, required env vars, tests, and failure modes.

## Quality and safety gate
Never scrape when an official API is required or available; do not commit credentials.

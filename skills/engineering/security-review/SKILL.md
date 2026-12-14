---
name: security-review
description: Review application code, APIs, authentication, uploads, and integrations for common security weaknesses.
---

# Security Review

## Inputs
Repository/diff, threat boundaries, auth model, uploads, external integrations, and target environment.

## Workflow
1. Review authentication and server-side authorization separately. 2. Check IDOR/BOLA and tenant boundaries. 3. Validate inputs and defend against injection. 4. For URL fetchers, inspect SSRF, redirects, private IPs, and DNS rebinding. 5. For uploads, enforce size/type limits and isolate processing. 6. Review OAuth state, redirect URIs, token storage, and revocation. 7. Search for secret leakage. 8. Review rate limits, timeouts, retries, and dependency provenance. 9. Prioritize findings by impact and exploitability.

## Output contract
Findings ranked Critical/High/Medium/Low with code evidence, impact, remediation, and retest status.

## Quality and safety gate
Do not run destructive tests against production or access data beyond authorization. A review is not a penetration test unless authorized testing actually occurred.

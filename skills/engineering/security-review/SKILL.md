---
name: security-review
description: Review application code, APIs, authentication, uploads, and integrations for common security weaknesses.
---

# Security Review

## Review checklist
- Authentication and authorization are distinct; enforce least privilege server-side.
- Check IDOR/BOLA, insecure direct object access, tenant boundaries, and row-level security.
- Validate and normalize inputs; defend against injection and unsafe deserialization.
- For URL fetchers, defend against SSRF, private IP ranges, DNS rebinding, redirects, and protocol confusion.
- For uploads, enforce size/type limits, inspect actual content, randomize storage names, and isolate processing.
- Protect OAuth state, exact redirect URIs, token storage, refresh, revocation, and callback errors.
- Keep secrets out of client bundles, logs, commits, screenshots, and error messages.
- Apply rate limits, abuse controls, timeouts, retries, and idempotency to sensitive operations.
- Check dependency provenance, maintenance, license, and known vulnerabilities.
- Ensure logs and analytics minimize personal data.

## Method
Prioritize by exploitability and impact. Cite the exact code path and propose a minimal fix. Do not run destructive tests against production or access data beyond authorization.

## Output
Findings ranked Critical/High/Medium/Low, evidence, impact, remediation, and retest status. A review is not a penetration test unless authorized testing actually occurred.

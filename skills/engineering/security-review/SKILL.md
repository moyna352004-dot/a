---
name: security-review
description: Review application code, APIs, authentication, uploads, and integrations for common security weaknesses.
---

# Security Review

## Inputs
Repository/diff, deployment context, data classification, trust boundaries, auth model, uploads, external integrations, and authorized test scope.

## Workflow
1. Establish the review scope, assets, attacker capabilities, sensitive data, trust boundaries, and explicit authorization limits.
2. Review authentication and server-side authorization separately. Check session lifecycle, role checks, tenant isolation, IDOR/BOLA, and privilege escalation.
3. Trace untrusted inputs through parsing, validation, storage, queries, templates, and command execution; check injection and unsafe deserialization.
4. For URL fetchers and webhooks, inspect SSRF, redirects, private/link-local IP ranges, DNS rebinding, signature validation, and replay protection.
5. For uploads and media processing, enforce size/type limits, isolate parsers, restrict file paths, and protect temporary storage.
6. Review OAuth state/PKCE, redirect URI validation, token storage/refresh/revocation, scopes, and callback ownership.
7. Search for secrets, personal data exposure, unsafe logs, insecure defaults, and missing retention/deletion controls.
8. Review rate limits, timeouts, retries, dependency provenance, patch status, and operational monitoring.
9. Rank each finding by severity, likelihood, exploitability, impact, and confidence; include code location and a safe reproduction path.
10. Recommend prioritized fixes and define regression/retest checks. Separate verified findings from suspected risks and untested areas.

## Output contract
Findings ranked Critical/High/Medium/Low with code evidence, affected boundary, impact, exploitability, remediation, regression test, and retest status; include scope, limitations, and residual risks.

## Quality and safety gate
Do not run destructive tests against production or access data beyond authorization. A code review is not a penetration test unless authorized testing actually occurred. Never publish secrets or exploit details that would enable unauthorized access.

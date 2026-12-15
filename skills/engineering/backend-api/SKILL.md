---
name: backend-api
description: Design reliable, secure server endpoints and background workflows.
---

# Backend API Design

## Inputs
API consumers, resource model, auth model, data classification, service limits, and operational constraints.

## Workflow
1. Define resource semantics, method behavior, idempotency, and versioning policy.
2. Validate request schemas server-side; reject unknown or malformed fields deliberately.
3. Authenticate callers and authorize every resource/action at the server boundary.
4. Return consistent status codes and structured safe errors; never expose stack traces or secrets.
5. Add pagination, idempotency keys, timeouts, rate limits, bounded retries, and request-size limits as appropriate.
6. Use request/correlation IDs and structured logs with sensitive-field redaction.
7. Define concurrency behavior, transaction boundaries, and duplicate-delivery handling for background jobs.
8. Test validation, unauthorized/forbidden access, not-found, conflict, throttling, timeout, retry, and partial-failure paths.
9. Document the contract and backward-compatibility expectations.

## Output contract
API contract, authorization matrix, implementation plan, operational behavior, and positive/negative test cases.

## Quality and safety gate
Do not leak internal errors or sensitive data. Retries must be bounded and safe for non-idempotent operations.

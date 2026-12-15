---
name: backend-api
description: Design reliable, secure server endpoints and background workflows.
---

# Backend API Design

## Inputs
API consumers, resource model, auth model, data classification, service limits, deployment environment, and operational constraints.

## Workflow
1. Define resource semantics, method behavior, idempotency, versioning, and compatibility policy.
2. Validate request schemas server-side; reject unknown, malformed, oversized, or unexpected fields deliberately.
3. Authenticate callers and authorize every resource/action at the server boundary, including tenant ownership.
4. Return consistent status codes and structured safe errors; never expose stack traces, secrets, or internal identifiers unnecessarily.
5. Add pagination, idempotency keys, timeouts, rate limits, bounded retries, and request-size limits as appropriate.
6. Define transaction boundaries, concurrency behavior, and duplicate-delivery handling for background jobs.
7. Use request/correlation IDs and structured logs with sensitive-field redaction and useful operational metrics.
8. Define webhook signature/replay validation and safe handling of provider callbacks where relevant.
9. Test validation, unauthorized/forbidden access, not-found, conflict, throttling, timeout, retry, and partial-failure paths.
10. Document the contract, deployment configuration, rollback considerations, and backward-compatibility expectations.

## Output contract
API contract, request/response schemas, authorization matrix, error model, implementation plan, operational behavior, and positive/negative test cases.

## Quality and safety gate
Do not leak internal errors or sensitive data. Retries must be bounded and safe for non-idempotent operations. Do not treat client-side checks as server authorization.

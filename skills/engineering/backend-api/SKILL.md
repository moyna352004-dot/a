---
name: backend-api
description: Design reliable server endpoints and background workflows.
---

# Backend API Design

## Inputs
API consumers, data model, auth model, service constraints.

## Workflow
1. 1.
2. Define resource and operation semantics.
3. 2.
4. Validate schemas server-side.
5. 3.
6. Enforce authentication and authorization.
7. 4.
8. Return consistent status codes and safe errors.
9. 5.
10. Add pagination, idempotency, timeouts, rate limits, and retries as needed.
11. 6.
12. Log request IDs without secrets.
13. 7.
14. Test failure paths..

## Output contract
API contract, implementation plan, and tests.

## Quality and safety gate
Avoid leaking internal stack traces or sensitive data in responses.

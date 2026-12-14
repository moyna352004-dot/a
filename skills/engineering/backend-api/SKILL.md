---
name: backend-api
description: Design reliable server endpoints and background workflows.
---

# Backend API Design

## Inputs
API consumers, data model, auth model, service constraints.

## Workflow
1. Define resource and operation semantics.

2. Validate schemas server-side.

3. Enforce authentication and authorization.

4. Return consistent status codes and safe errors.

5. Add pagination, idempotency, timeouts, rate limits, and retries as needed.

6. Log request IDs without secrets.

7. Test failure paths.

## Output contract
API contract, implementation plan, and tests.

## Quality and safety gate
Avoid leaking internal stack traces or sensitive data in responses.

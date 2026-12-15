---
name: fullstack
description: Build and maintain full-stack applications across frontend, backend, databases, authentication, integrations, and deployment.
---

# Full-Stack Engineering

## Inputs
User stories, repository and stack, data flows, trust boundaries, auth model, service dependencies, and acceptance criteria.

## Workflow
1. Convert the request into user stories and observable acceptance criteria.
2. Inspect framework/runtime versions, package manager, scripts, repository conventions, and deployment model.
3. Map frontend, API, provider, worker, and database data flows; mark trust boundaries.
4. Design relational constraints, indexes, migrations, tenant isolation, and retention.
5. Define API contracts, validation, authorization, idempotency, and safe error behavior.
6. Implement UI loading/empty/error/success states without treating client checks as security controls.
7. Keep secrets in environment variables or secret stores; separate preview and production configuration.
8. Add unit, integration, and regression tests for critical paths and failure modes.
9. Run lint, typecheck, tests, and production build where available; report exact commands and results.
10. Verify deployment only when authorized and accessible; record deployed commit, smoke tests, and rollback plan.

## Output contract
Architecture and trust-boundary summary, changed files, schema/API notes, security model, test results, deployment evidence, and rollback considerations.

## Quality and safety gate
Never commit secrets. Do not claim a runtime path is verified from code inspection alone. Do not perform production changes without authorization.

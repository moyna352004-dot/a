---
name: fullstack-engineering
description: Build and maintain full-stack applications across frontend, backend, databases, authentication, integrations, and deployment.
---

# Fullstack Engineering

## Inputs
Requirements, repository, stack, data flows, auth model, and acceptance criteria.

## Workflow
1. Convert the request into user stories and observable acceptance criteria. 2. Inspect framework versions, package manager, scripts, and existing conventions. 3. Map data flows and trust boundaries. 4. Design constraints, indexes, migrations, and access policies. 5. Validate inputs and enforce authorization server-side. 6. Keep secrets in environment variables or secret stores. 7. Add regression tests for critical paths. 8. Run lint, typecheck, tests, and production build where available. 9. Verify deployment only when authorized and accessible.

## Output contract
Architecture summary, changed files, migration/config notes, tests with exact results, deployment status, and rollback considerations.

## Quality and safety gate
Never commit secrets. Do not claim a runtime path is verified from code inspection alone.

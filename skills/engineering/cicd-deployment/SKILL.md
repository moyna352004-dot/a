---
name: cicd-deployment
description: Configure repeatable, secure build, test, and deployment workflows.
---

# CI/CD and Deployment

## Inputs
Repository and branch model, hosting platform, build/runtime versions, environment variables, migrations, test commands, release owner, and rollback constraints.

## Workflow
1. Inspect the existing build, deploy, branch, and environment model before changing it.
2. Define required gates: formatting/lint, typecheck, unit/integration tests, build, dependency/security checks, and artifact validation.
3. Keep secrets in the hosting provider's secret store; scope them by environment and never echo them in logs.
4. Separate preview and production URLs, OAuth callbacks, API origins, and environment variables.
5. Order database migrations for backward compatibility; use expand/migrate/contract when zero-downtime matters.
6. Pin runtime/tool versions where practical, cache safely, and keep artifacts reproducible.
7. Add health checks, smoke tests, deployment provenance, and an explicit rollback path.
8. Verify the deployed commit SHA and critical live routes only when the environment is accessible.
9. Record quota/cost implications and obtain authorization before production changes.

## Output contract
Pipeline plan/config, environment matrix, migration order, exact run results, deployed commit evidence, rollback strategy, and unresolved risks.

## Quality and safety gate
Never deploy to production or change domains/secrets without authorization. A green build is not proof that live routes work.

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
4. Separate preview and production URLs, OAuth callbacks, API origins, and environment variables; verify exact redirect configuration.
5. Order database migrations for backward compatibility; use expand/migrate/contract when zero-downtime matters.
6. Pin runtime/tool versions where practical, cache safely, and keep build artifacts reproducible.
7. Add concurrency controls, cancellation policy, least-privilege workflow permissions, and protection against overlapping deployments.
8. Add health checks, smoke tests, deployment provenance, and an explicit rollback path.
9. Verify the deployed commit SHA and critical live routes only when the environment is accessible and deployment is authorized.
10. Record quota/cost implications, deployment results, and any checks that remain unverified.

## Output contract
Pipeline plan/config, environment matrix, migration order, workflow permissions, exact run results, deployed commit evidence, rollback strategy, and unresolved risks.

## Quality and safety gate
Never deploy to production or change domains/secrets without authorization. A green build is not proof that live routes work. Do not claim deployment success from a queued workflow.

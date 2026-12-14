---
name: cicd-deployment
description: Configure repeatable build, test, and deployment workflows.
---

# CI/CD and Deployment

## Inputs
repo, hosting platform, branch strategy, env vars.

## Workflow
1. Inspect current deployment model.

2. Define build/test gates.

3. Keep secrets in provider settings.

4. Separate preview and production configuration.

5. Verify migrations and deploy ordering.

6. Add health checks and rollback strategy.

7. Confirm deployed commit and test live critical routes.

## Output contract
Pipeline plan/config and deployment evidence.

## Quality and safety gate
Never deploy to production or change domains/secrets without user authorization.

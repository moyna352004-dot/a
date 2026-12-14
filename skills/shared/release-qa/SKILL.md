---
name: release-qa
description: Verify a software or creative deliverable before release and report evidence-based readiness.
---

# Release QA

## Checklist
- Requirements and acceptance criteria are written.
- Build/package succeeds with the target toolchain.
- Lint, typecheck, unit, integration, and end-to-end tests run where available.
- Critical user journeys work, including auth and error states.
- Mobile and desktop layouts are inspected.
- Accessibility basics are checked: keyboard, labels, focus, contrast, reduced motion.
- Secrets and environment variables are not exposed.
- Migrations, backup, rollback, and deployment configuration are reviewed.
- External integrations, quotas, and failure handling are understood.
- Actual release URL/artifact is opened and verified when deployment is in scope.

## Report format
For each check, use PASS (evidence), FAIL (reproduction), BLOCKED (why), or NOT RUN. Never convert NOT RUN into PASS. Include the exact command, environment, and date when practical.

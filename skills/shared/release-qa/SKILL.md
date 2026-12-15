---
name: release-qa
description: Verify a software or creative deliverable before release and report evidence-based readiness.
---

# Release QA

## Inputs
Acceptance criteria, target environment, build artifact or deployment URL, test commands, permissions, and release constraints.

## Workflow
1. Confirm outcome, scope, and acceptance criteria before testing.
2. Inspect the exact commit/artifact and environment configuration being released.
3. Run relevant formatting/lint, typecheck, unit, integration, and end-to-end tests where available.
4. Verify critical user journeys, including authentication, authorization, data persistence, and error states.
5. Inspect mobile/desktop layouts, keyboard access, labels, focus, contrast, and reduced motion when UI is involved.
6. Review secrets, environment variables, migrations, backups, rollback, monitoring, and deployment configuration.
7. Open the actual release artifact or URL and verify it when access is available.
8. Record each check as PASS, FAIL, BLOCKED, or NOT RUN with exact evidence and environment.
9. Make a release recommendation only after distinguishing tested paths from untested assumptions.

## Output contract
Release report with commit/artifact identity, check status, exact commands, environment, date, evidence, blockers, recommendation, and rollback considerations.

## Quality and safety gate
A check is PASS only when evidence exists. Never convert NOT RUN into PASS. A successful build does not prove runtime correctness. Do not deploy, spend money, or change production without authorization.

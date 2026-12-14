---
name: release-qa
description: Verify a software or creative deliverable before release and report evidence-based readiness.
---

# Release QA

## Inputs
Acceptance criteria, target environment, build artifact or deployment URL, test commands, and release constraints.

## Workflow
1. Confirm the requested outcome and acceptance criteria.
2. Run the relevant lint, typecheck, unit, integration, and end-to-end tests where available.
3. Verify critical user journeys, including authentication and error states.
4. Inspect mobile and desktop layouts when a UI is involved.
5. Check keyboard access, labels, focus, contrast, and reduced motion.
6. Review secrets, environment variables, migrations, backups, rollback, and deployment configuration.
7. Open the actual release artifact or URL and verify it when access is available.
8. Record every check as PASS, FAIL, BLOCKED, or NOT RUN with evidence.

## Output contract
A release report with check status, exact commands, environment, date, evidence, blockers, and rollback considerations.

## Quality and safety gate
A check is PASS only when evidence exists. Never convert NOT RUN into PASS. A successful build does not prove runtime correctness. Do not deploy, spend money, or change production without authorization.

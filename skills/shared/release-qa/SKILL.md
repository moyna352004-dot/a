---
name: release-qa
description: Verify a software or creative deliverable against acceptance criteria and produce an evidence-based release recommendation.
---

# Release QA

## Inputs
Exact commit/artifact, acceptance criteria, target environment, test commands, permissions, and release constraints.

## Workflow
1. Freeze the release candidate identity (commit, artifact hash, version, and environment).
2. Map each acceptance criterion to a specific test or inspection.
3. Run formatting/lint, typecheck, unit, integration, and end-to-end tests where available.
4. Verify critical journeys, including auth, authorization, persistence, exports, and error states.
5. Inspect responsive layouts, keyboard access, labels, focus, contrast, reduced motion, and localization for UI releases.
6. Review secrets/configuration, migrations, backups, monitoring, rollback, and quota/cost exposure.
7. Open and inspect the actual release artifact or URL; record browser/player versions.
8. Mark every check PASS, FAIL, BLOCKED, or NOT RUN with exact evidence.
9. Make a go/no-go recommendation that distinguishes tested scope from unverified assumptions.

## Output contract
Release report with artifact identity/hash, check matrix, exact commands/environment, evidence, blockers, recommendation, and rollback plan.

## Quality and safety gate
PASS requires evidence. Never convert NOT RUN into PASS. A green build does not prove runtime correctness. Do not deploy or spend money without authorization.

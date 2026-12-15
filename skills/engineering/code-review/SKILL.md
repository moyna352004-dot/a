---
name: code-review
description: Review changes for correctness, maintainability, security, and regression risk.
---

# Code Review

## Inputs
Diff, requirements, surrounding code, architecture, tests, and supported runtime versions.

## Workflow
1. Read the complete diff and relevant callers/callees before judging an isolated line.
2. Map each change to an acceptance criterion and identify behavior changes.
3. Check correctness, boundary values, null/empty states, concurrency, and failure handling.
4. Inspect authentication, authorization, tenant isolation, input validation, secrets, and data exposure.
5. Review performance, accessibility, compatibility, migrations, and observability where relevant.
6. Inspect tests for meaningful assertions and missing negative/regression cases.
7. Report actionable findings with file/line evidence, severity, confidence, and a concrete fix.
8. Separate verified defects from questions, assumptions, and optional improvements.

## Output contract
Findings first, ordered by severity; each includes location, impact, reproduction/evidence, and recommended fix. Finish with tested areas and residual risks.

## Quality and safety gate
Do not report style preferences as blockers unless project conventions require them. Do not claim tests ran unless commands/results are available.

---
name: code-review
description: Review changes for correctness, maintainability, security, and regression risk.
---

# Code Review

## Inputs
Complete diff, requirements, surrounding code, architecture, tests, supported runtime versions, and deployment context.

## Workflow
1. Read the complete diff and relevant callers/callees before judging an isolated line.
2. Map each change to an acceptance criterion and identify intentional and accidental behavior changes.
3. Check correctness, boundary values, null/empty states, concurrency, idempotency, and failure handling.
4. Inspect authentication, authorization, tenant isolation, input validation, secrets, logging, and data exposure.
5. Review performance, accessibility, compatibility, migrations, observability, and rollback implications where relevant.
6. Inspect tests for meaningful assertions, deterministic setup, negative cases, and regression coverage.
7. Check error messages and user-facing states for clarity without leaking sensitive implementation details.
8. Report actionable findings with file/line evidence, severity, confidence, impact, and a concrete fix.
9. Separate verified defects from questions, assumptions, style suggestions, and optional improvements.
10. Recheck whether proposed fixes preserve behavior and identify any untested areas.

## Output contract
Findings first, ordered by severity; each includes location, impact, reproduction/evidence, and recommended fix. Finish with scope, tests actually run, compatibility notes, and residual risks.

## Quality and safety gate
Do not report style preferences as blockers unless project conventions require them. Do not claim tests ran unless commands/results are available. Avoid reproducing secrets or sensitive user data in review comments.

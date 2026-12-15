---
name: debugging
description: Diagnose and fix reproducible software defects with root-cause evidence and regression coverage.
---

# Debugging

## Inputs
Exact error, expected behavior, minimal reproduction, environment/runtime, recent changes, sanitized logs, and access boundaries.

## Workflow
1. Capture the exact error, expected behavior, affected users, and shortest reproduction path.
2. Reproduce before editing; record environment, commit/version, inputs, and baseline result.
3. Trace the failing path across UI, network, server, database, queue, cache, and provider boundaries as relevant.
4. Rank hypotheses by evidence and choose the smallest diagnostic test that distinguishes them.
5. Inspect logs and state transitions with secrets and personal data redacted; avoid changing several variables at once.
6. Identify root cause; separate trigger, symptom, and contributing conditions.
7. Apply the smallest safe fix and preserve existing behavior and data.
8. Add a regression test that failed before the fix and passes afterward.
9. Run focused, adjacent, and broader checks; retest the original path and important failure/recovery paths.
10. Record residual uncertainty, deployment considerations, monitoring, and rollback/recovery notes.

## Output contract
Reproduction steps, baseline evidence, root cause, patch summary, regression test, commands/results, retest evidence, and residual risk.

## Quality and safety gate
Redact tokens, cookies, personal data, and sensitive logs. Never claim fixed without verifying the original failure path. Do not delete data or alter production state while diagnosing without explicit authorization.

---
name: debugging
description: Diagnose and fix reproducible software defects with root-cause evidence and regression coverage.
---

# Debugging

## Inputs
Exact error, minimal reproduction, environment/runtime, recent changes, and sanitized logs.

## Workflow
1. Capture the exact error, expected behavior, and shortest reproduction path.
2. Reproduce before editing; record environment and baseline result.
3. Trace the failing path across UI, network, server, database, queue, and provider boundaries.
4. Rank hypotheses and run the smallest test that distinguishes them.
5. Identify root cause; separate trigger, symptom, and contributing conditions.
6. Apply the smallest safe fix and preserve existing behavior.
7. Add a regression test that failed before the fix and passes afterward.
8. Run focused, adjacent, and broader checks; retest the original path.
9. Record remaining uncertainty and rollback/recovery notes.

## Output contract
Reproduction, root cause, patch summary, before/after test evidence, commands/results, and residual risk.

## Quality and safety gate
Redact tokens, cookies, personal data, and sensitive logs. Never claim fixed without verifying the original failure path.

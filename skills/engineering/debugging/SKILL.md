---
name: debugging
description: Diagnose and fix reproducible software defects, failed builds, runtime errors, and integration problems.
---

# Debugging

## Inputs
Exact error, reproduction steps, environment, recent changes, and sanitized logs.

## Workflow
1. Capture exact error and reproduction path. 2. Reproduce before editing. 3. Trace UI, network, server, database, and provider boundaries. 4. Rank hypotheses and run the smallest distinguishing test. 5. Fix root cause rather than symptoms. 6. Add regression coverage. 7. Run focused then broader tests. 8. Verify the original path and adjacent flows.

## Output contract
Root cause, patch summary, regression test, commands/results, and remaining uncertainty.

## Quality and safety gate
Do not expose tokens, cookies, personal data, or sensitive logs. Never claim fixed without required runtime verification.

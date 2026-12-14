---
name: debugging
description: Diagnose and fix reproducible software defects, failed builds, runtime errors, and integration problems.
---

# Debugging

## Workflow
1. Capture the exact error, route/action, environment, recent changes, and reproduction steps.
2. Reproduce before editing. If not reproducible, gather logs and mark hypotheses as unconfirmed.
3. Trace the failure from UI through network, server, database, and third-party boundary.
4. Form ranked hypotheses and design the smallest test that distinguishes them.
5. Fix the root cause; avoid broad rewrites and speculative configuration changes.
6. Add a regression test for the reproduced failure.
7. Run the smallest relevant test first, then the broader suite.
8. Verify the original reproduction path and inspect adjacent flows.
9. Report cause, patch, test evidence, and remaining uncertainty.

## Rules
Never claim "fixed" from code inspection alone when runtime verification is required. Do not expose tokens, cookies, personal data, or full sensitive logs.

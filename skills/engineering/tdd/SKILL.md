---
name: tdd
description: Build regression-safe changes through focused, reproducible tests.
---

# Test-Driven Development

## Inputs
Observable behavior, reproduction or acceptance criteria, runtime, and test framework.

## Workflow
1. Reduce the requirement to one observable behavior and a failing edge case.
2. Write the smallest test first; assert externally visible behavior rather than implementation details.
3. Run it and confirm it fails for the expected reason, not because of a broken test setup.
4. Implement the smallest change that satisfies the test.
5. Run the focused test and inspect the assertion output.
6. Refactor only after green; keep the test behavior unchanged.
7. Add boundary, invalid-input, regression, and failure-path cases.
8. Run adjacent tests and the broader suite; report commands and exact totals.

## Output contract
Test-first change, source/test artifacts, red-phase evidence, green-phase evidence, regression coverage, and remaining gaps.

## Quality and safety gate
Do not weaken assertions or delete failing tests merely to obtain a pass. Distinguish tests authored from tests actually executed.

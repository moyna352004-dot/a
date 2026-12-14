---
name: tdd
description: Build regression-safe changes through focused tests.
---

# Test-Driven Development

## Inputs
behavior, reproduction, test framework.

## Workflow
1. Write a failing test for the required behavior.

2. Confirm it fails for the expected reason.

3. Implement the smallest fix.

4. Run the focused test.

5. Refactor without changing behavior.

6. Run adjacent and full tests.

7. Include edge cases and failure paths.

## Output contract
Tests and implementation with actual run results.

## Quality and safety gate
Do not weaken assertions merely to make a test pass.

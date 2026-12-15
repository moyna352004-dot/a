---
name: tdd
description: Build regression-safe changes through focused, reproducible tests.
---

# Test-Driven Development

## Inputs
Observable behavior, reproduction steps or acceptance criteria, runtime, test framework, fixtures, and regression risk.

## Workflow
1. Reduce the requirement to one observable behavior and identify a representative failing case.
2. Write the smallest test first; assert externally visible behavior rather than private implementation details.
3. Run the test and confirm it fails for the expected reason, not because the test setup or fixture is broken.
4. Implement the smallest change that satisfies the behavior without weakening the test.
5. Run the focused test and inspect the assertion output, logs, and relevant side effects.
6. Refactor only after green; preserve behavior and keep the test passing.
7. Add boundary, invalid-input, regression, concurrency, and failure-path cases where relevant.
8. Use the correct test level: unit for isolated logic, integration for component contracts, and end-to-end for critical user journeys.
9. Keep tests deterministic; isolate network, clock, randomness, and external services behind fixtures or controlled adapters.
10. Run adjacent tests and the broader suite. Record exact commands, environment, totals, skipped tests, and remaining gaps.

## Output contract
Test-first change with source/test artifacts, red-phase evidence, green-phase evidence, regression coverage, commands and environment, test totals, and known gaps.

## Quality and safety gate
Do not weaken assertions or delete failing tests merely to obtain a pass. Distinguish tests authored from tests actually executed. A mocked integration test is not proof of a live provider integration.

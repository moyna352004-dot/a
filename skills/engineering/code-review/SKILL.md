---
name: code-review
description: Review changes for correctness, maintainability, security, and regression risk.
---

# Code Review

## Inputs
diff, requirements, tests, architecture.

## Workflow
1. Read the diff and surrounding code.

2. Check correctness and edge cases.

3. Inspect auth/data boundaries and error handling.

4. Review performance and accessibility.

5. Check tests for meaningful assertions.

6. Report only actionable findings with file/line evidence.

## Output contract
Findings prioritized by severity and confidence.

## Quality and safety gate
Do not report stylistic preferences as blockers unless project conventions require them.

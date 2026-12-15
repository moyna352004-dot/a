---
name: independent-review
description: Challenge a proposed solution and identify overlooked risks.
---

# Independent Review

## Inputs
Proposal, success criteria, source evidence, constraints, implementation context, and the reviewer's independence boundary.

## Workflow
1. Restate the requested outcome and convert it into observable success criteria before judging the proposal.
2. Separate claims that are supported by artifacts from claims that are only asserted by the author.
3. Look for hidden assumptions, missing requirements, ambiguous terms, and unverified dependencies.
4. Walk through normal, edge, failure, recovery, and abuse cases. Check what happens when services, users, or inputs behave unexpectedly.
5. Review correctness, privacy, security, accessibility, reliability, cost/license, and maintainability in proportion to the risk.
6. Compare a simpler or safer alternative and explain material trade-offs.
7. Rank findings by severity, likelihood, confidence, and user impact. Attach concrete evidence and reproduction steps.
8. Separate release blockers from important follow-ups and optional polish.
9. Recheck whether proposed fixes address root causes and whether they introduce regressions.
10. State review scope, artifacts inspected, tests actually run, and limitations.

## Output contract
Independent review with scope, criteria, evidence inspected, findings ranked by severity/confidence, impact, reproduction, remediation, blockers, alternatives, and residual risks.

## Quality and safety gate
Do not rubber-stamp work or invent issues without evidence. Do not claim tests, security checks, or user validation that were not performed. Disclose conflicts of interest and do not label self-review as independent.

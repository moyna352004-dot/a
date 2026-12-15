# Evidence-Based Mastery Roadmap

## Baseline at 2026-12-15
- Skill paths: 67
- Generated challenge specifications: 3,350 (50 per skill; a challenge pool, not completed executions)
- Mastery threshold: 35 distinct evidence-backed PASS executions per skill, including at least five advanced-level final-exam cases
- Actual evidenced executions: 88
- PASS: 78; FAIL: 0; BLOCKED: 10
- Distinct skill paths with at least one execution attempt: 67
- Skills mastered: 0

## Completion math
- Required mastery evidence: 35 PASS executions per skill × 67 skills = 2,345 distinct challenge-linked PASS outcomes.
- Existing PASS evidence: 78.
- Additional PASS executions required: 3,272.
- Historical BLOCKED attempts: 10; eight have since been re-tested successfully, while two remain unresolved. A blocked attempt never counts as PASS.
- A FAIL must be fixed and retested; a challenge specification or green static CI run does not count as an actual skill execution.

## Execution stages
1. Resolve all environment blockers and convert blocked attempts into evidence-backed passes.
2. Build each skill from 1–10 PASS cases using varied task types and constraints.
3. Exercise edge cases, failure recovery, security, accessibility, localization, and cost trade-offs.
4. Reach 25 PASS cases per skill and perform an independent quality review.
5. Reach 50 PASS cases per skill; audit evidence and verify no critical unresolved issue.
6. Mark a skill MASTERED only when its own per-skill ledger shows 50/50 PASS.

## Current blocker register
- video/captions-audio: synthetic Bengali speech and timed SRT were generated, but final human listening/intelligibility verification is still required.
- video/remotion: Remotion package/runtime is unavailable in this environment; install and license validation are still needed.

## Operating rules
- Record one distinct input/output/evidence bundle per execution.
- Never fabricate PASS, test output, or completion.
- Keep the source of truth in `qa/skill-execution-status.json` and reconcile the Markdown register after each batch.
- No background work is assumed after the current session ends.

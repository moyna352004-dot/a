# Evidence-Based Mastery Roadmap

## Baseline at 2026-12-15
- Skill paths: 67
- Generated challenge specifications: 3,350 (50 per skill; these are prompts/specs, not completed executions)
- Actual evidenced executions: 70
- PASS: 60; FAIL: 0; BLOCKED: 10
- Distinct skill paths with at least one execution attempt: 67
- Skills mastered: 0

## Completion math
- Required evidence: 50 PASS executions per skill × 67 skills = 3,350 PASS executions.
- Existing PASS evidence: 60.
- Additional PASS executions required: 3,290.
- Existing BLOCKED attempts: 10; each must be unblocked, rerun, and pass before it contributes to mastery.
- A FAIL must be fixed and retested; a challenge specification or green static CI run does not count as an actual skill execution.

## Execution stages
1. Resolve all environment blockers and convert blocked attempts into evidence-backed passes.
2. Build each skill from 1–10 PASS cases using varied task types and constraints.
3. Exercise edge cases, failure recovery, security, accessibility, localization, and cost trade-offs.
4. Reach 25 PASS cases per skill and perform an independent quality review.
5. Reach 50 PASS cases per skill; audit evidence and verify no critical unresolved issue.
6. Mark a skill MASTERED only when its own per-skill ledger shows 50/50 PASS.

## Blocker register
- engineering/api-integration: needs a named provider/API contract and a testable integration target.
- engineering/frontend-implementation: a static fixture exists; a real target app is still needed for product-level verification.
- engineering/fullstack: needs a real app repo and isolated backend/database/auth services.
- shared/release-qa: needs a defined release artifact and target environment.
- video/captions-audio: needs authorized speech audio for transcript and sync verification.
- video/editing-pipeline: needs an authorized source video and edit brief.
- video/remotion: Remotion package/runtime is unavailable in this environment.
- web/accessibility: needs full target routes and assistive-technology verification beyond the static fixture.
- web/browser-qa: needs the target app routes and supported browser matrix.
- web/scroll-choreography: needs an actual scroll page and rendered motion test.

## Operating rules
- Record one distinct input/output/evidence bundle per execution.
- Never fabricate PASS, test output, or completion.
- Keep the source of truth in `qa/skill-execution-status.json` and reconcile the Markdown register after each batch.
- No background work is assumed after the current session ends.

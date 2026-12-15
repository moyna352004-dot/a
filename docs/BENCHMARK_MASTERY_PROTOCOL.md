# Benchmark and Mastery Protocol

## Scope
The library contains 67 skills. Keep a pool of 50 distinct challenge specifications per skill (3,350 total), but set the practical mastery target at 35 distinct evidence-backed PASS executions per skill. Generating a challenge pack is not the same as practicing or executing it.

## Status rules
- NOT_RUN: scenario exists but no execution evidence.
- BLOCKED: execution cannot proceed because a required tool, asset, permission, or compute resource is missing.
- FAIL: execution happened and acceptance criteria were not met.
- PASS: execution happened and its output/evidence was inspected.
- RETEST_PASS: a previously failed scenario was fixed and rerun successfully.

Never mark a scenario PASS based only on reading its instructions, generating a prompt, or running a Markdown validator.

## Test tiers
1. Static checks: frontmatter, required sections, links, placeholders, formatting, duplicate names.
2. Scenario quality checks: 50 distinct task specifications per skill, coverage of foundation/applied/advanced levels and varied contexts.
3. Real task execution: run the skill against actual inputs and inspect produced artifacts.
4. Regression: rerun failed cases after a skill change and verify prior PASS cases are not broken.
5. External environment checks: render, playback, browser interaction, deploy, API integration, or mobile compatibility only when the required runtime, sample assets, and permissions exist.

## Mastery gate
A skill may be labelled "benchmark-ready" when its 50-case pack is generated and its instructions pass static checks. It may be labelled "practically validated" only after a representative set of real tasks passes with evidence. It may be labelled "mastered" only after 35 distinct challenge cases have a latest evidence-backed PASS, including at least five advanced-level cases used as a final exam; failures must be fixed and retested, and no unresolved critical issue may remain. The 50-case pack is a choice pool, not a requirement to execute every case.

## Evidence record
For every executed case record:
- case ID and skill version/commit
- date and executing model/agent
- exact input and relevant constraints
- output artifact or reproducible reference
- acceptance criteria and observed result
- status, failure cause, fix, and retest link

## Resource and safety boundaries
This repository is free-first. GitHub Actions quotas and run time apply. Real video rendering, browser tests, hosted model inference, API calls, and cloud storage may need local compute or paid services. Never enable billing or spend money without explicit approval. Do not upload private source material, credentials, or user data to CI artifacts.

## Current honest baseline
The static validator has previously passed on the main branch. That does not establish that every skill has met the 35-PASS mastery gate. The 3,350 challenge specifications remain a pool; the mastery execution target is 2,345 PASS outcomes across 67 skills, subject to per-skill evidence and final-exam checks.

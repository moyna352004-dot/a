# Resumable skill execution runner

The runner is opt-in. Its default mode only prints a plan and does not call a model, access provider credentials, or write evidence:

```sh
node scripts/run-skill-benchmarks.mjs --limit=5
```

Actual execution requires all three safeguards:

1. A provider adapter module located under `scripts/providers/`.
2. `SKILL_AGENT_ADAPTER` set to that adapter's repository-relative path.
3. `SKILL_RUN_APPROVED=YES` set only after the operator has approved provider use and any associated cost.

Then run, for example:

```sh
SKILL_RUN_APPROVED=YES \\
SKILL_AGENT_ADAPTER=scripts/providers/my-provider.mjs \\
node scripts/run-skill-benchmarks.mjs --execute --limit=5
```

The adapter must export:

- `metadata.model`, `metadata.model_version`, and optionally `metadata.platform`.
- `async runChallenge({ challenge, skillMarkdown })`, returning `output`, `result` (`PASS`, `FAIL`, or `BLOCKED`), `reason`, and for a proposed PASS an independent `review`.

The review must identify a reviewer, use method `independent_model`, `human`, or `automated_checks`, set `approved: true`, and explicitly pass every acceptance criterion. A provider's unsupported self-declared PASS is converted to BLOCKED. The evidence validator repeats these checks. This is a structural safeguard, not a guarantee that the reviewer is genuinely independent or that the work is high quality; evidence must still be inspected.

The runner resumes by skipping challenge IDs that already have a recorded agent PASS. It writes a unique evidence record and output artifact per run, then validates and reconciles. It processes sequentially and accepts a maximum of 50 challenges per invocation. It does not modify the mastery ledger; ledger changes remain a separately reviewed operation.

No provider adapter, API key, or paid execution has been configured in this repository by this change. Do not set the approval variable until provider and cost are understood.

## Balanced first-pass coverage

To preview one not-yet-passed challenge for each skill before selecting second-round challenges, use:

```sh
node scripts/run-skill-benchmarks.mjs --limit=67 --spread
```

The `--spread` option selects round-robin across skill paths, so a 67-case plan covers all 67 skills when each has an eligible challenge. It is still plan-only unless `--execute` is supplied. The current runner executes sequentially; `--spread` is a fairness/order option, not parallel execution. Provider approval, a valid adapter, and secure credentials remain required for actual agent runs.

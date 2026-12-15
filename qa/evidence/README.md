# Structured execution evidence

Store one JSON file per independently verifiable case under this directory (subfolders by skill are recommended). Validate records with `node scripts/validate-evidence.mjs`.

- `agent_skill_execution`: a model/agent actually performs the skill task. Requires model and model_version.
- `automated_fixture_test`: a deterministic test of a skill using a controlled fixture. Requires runtime and runtime_version. It is tracked separately and is not silently promoted to an agent execution.
- `human_review`: a human-performed review with its own recorded output and artifacts.

Every record needs a unique case_id, the exact skill revision, UTC timestamp, input, output, acceptance criteria, result, reason, environment, and repository-relative artifact references. Every referenced artifact must exist in the repository. PASS requires non-empty output and at least one existing artifact. Never create evidence records from generated challenge specifications, static documentation, or an unexecuted plan.

The evidence validator checks structure and references. It does not independently judge whether an output satisfies the acceptance criteria; reviewers must do that, and the ledger must only be updated from reviewed evidence.


## PASS review requirement

A PASS record must include an explicit independent review. The reviewer must be identified, use `independent_model`, `human`, or `automated_checks`, approve the result, and mark every acceptance criterion as passed. The validator enforces this structure; it does not itself judge the quality or independence of a reviewer.

Independent-model reviews must identify a model different from the executing model. The validator rejects a self-review presented as independent evidence.

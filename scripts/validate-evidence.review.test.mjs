import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const evidenceRoot = join(root, "qa", "evidence");
const validator = join(root, "scripts", "validate-evidence.mjs");

test("rejects a model reviewing its own PASS", async () => {
  const dir = await mkdtemp(join(evidenceRoot, ".review-policy-test-"));
  try {
    const record = {
      case_id: "SB-TST-0002",
      challenge_id: "brand-discovery-01",
      execution_type: "agent_skill_execution",
      skill_path: "design/brand-discovery",
      skill_revision: "0000000000000000000000000000000000000000",
      timestamp_utc: "2026-12-15T00:00:00Z",
      input: { task: "review policy test" },
      output: { result: "done" },
      acceptance_criteria: ["The review must be independent."],
      result: "PASS",
      reason: "Intentional invalid self-review test.",
      environment: { platform: "CI", model: "same-model", model_version: "1" },
      artifact_refs: ["qa/evidence/README.md"],
      review: {
        reviewer: "same-model",
        method: "independent_model",
        approved: true,
        criteria_results: [{ criterion: "The review must be independent.", passed: true }]
      }
    };
    await writeFile(join(dir, "self-review.json"), JSON.stringify(record));
    const result = spawnSync(process.execPath, [validator], { cwd: root, encoding: "utf8" });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /independent reviewer must differ/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = process.cwd();
const evidenceRoot = join(root, "qa", "evidence");
const validator = join(root, "scripts", "validate-evidence.mjs");
const here = fileURLToPath(new URL(".", import.meta.url));

function validRecord(overrides = {}) {
  return {
    case_id: "SB-TST-0001",
    challenge_id: "brand-discovery-01",
    execution_type: "automated_fixture_test",
    skill_path: "design/brand-discovery",
    skill_revision: "0000000000000000000000000000000000000000",
    timestamp_utc: "2026-12-15T00:00:00Z",
    input: { task: "validator self-test" },
    output: { outcome: "completed" },
    acceptance_criteria: ["The evidence record is structurally valid."],
    result: "PASS",
    review: { reviewer: "Independent QA", method: "automated_checks", approved: true, criteria_results: ["The evidence record is structurally valid."].map(criterion => ({ criterion, passed: true })) },
    reason: "Validator self-test only; not a skill execution record.",
    environment: { platform: "GitHub Actions", runtime: "Node.js", runtime_version: "22" },
    artifact_refs: ["qa/evidence/README.md"],
    ...overrides
  };
}

async function runWith(records) {
  const dir = await mkdtemp(join(evidenceRoot, ".validator-test-"));
  try {
    await writeFile(join(dir, "case.json"), JSON.stringify(records, null, 2));
    return spawnSync(process.execPath, [validator], { cwd: root, encoding: "utf8" });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

test("accepts a complete, artifact-backed fixture record without persisting it", async () => {
  const result = await runWith(validRecord());
  assert.equal(result.status, 0, result.stderr + result.stdout);
  assert.match(result.stdout, /1 structured records/);
});

test("rejects duplicate case IDs", async () => {
  const result = await runWith([validRecord(), validRecord({ skill_path: "design/color-system" })]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /duplicate case_id/);
});

test("rejects missing artifact references", async () => {
  const result = await runWith(validRecord({ artifact_refs: ["qa/evidence/does-not-exist.txt"] }));
  assert.equal(result.status, 1);
  assert.match(result.stderr, /artifact does not exist/);
});

test("rejects non-UTC timestamps", async () => {
  const result = await runWith(validRecord({ timestamp_utc: "2026-12-15T00:00:00+06:00" }));
  assert.equal(result.status, 1);
  assert.match(result.stderr, /UTC timestamp ending in Z/);
});

test("rejects agent executions without model identity", async () => {
  const record = validRecord({
    execution_type: "agent_skill_execution",
    environment: { platform: "GitHub Actions" }
  });
  const result = await runWith(record);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /requires environment.model and environment.model_version/);
});


test("rejects PASS without an approved independent review", async () => {
  const record = validRecord({ review: null });
  const result = await runWith(record);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /PASS requires an approved independent review/);
});


test("rejects a model reviewing its own PASS", async () => {
  const record = validRecord({
    execution_type: "agent_skill_execution",
    environment: { platform: "GitHub Actions", model: "same-model", model_version: "1" },
    review: { reviewer: "same-model", method: "independent_model", approved: true, criteria_results: ["The evidence record is structurally valid."].map(criterion => ({ criterion, passed: true })) }
  });
  const result = await runWith(record);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /independent reviewer must differ/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const evidenceRoot = join(root, "qa", "evidence");
const manifestPath = join(root, "qa", "generated", "skill-challenges.json");
const reportPath = join(root, "qa", "generated", "challenge-evidence-status.json");
const reconciler = join(root, "scripts", "reconcile-challenge-evidence.mjs");

test("fixture PASS is mapped but never counted as agent skill mastery", async () => {
  const manifest = JSON.parse(await (await import("node:fs/promises")).readFile(manifestPath, "utf8"));
  const challenge = manifest.cases[0];
  const dir = await mkdtemp(join(evidenceRoot, ".reconcile-test-"));
  const recordPath = join(dir, "fixture.json");
  const record = {
    case_id: "SB-TST-9001",
    challenge_id: challenge.id,
    execution_type: "automated_fixture_test",
    skill_path: challenge.skill_path,
    skill_revision: "0000000000000000000000000000000000000000",
    timestamp_utc: "2026-12-15T00:00:00Z",
    input: { task: "temporary reconciliation test" },
    output: { outcome: "fixture completed" },
    acceptance_criteria: ["The challenge is linked to its skill."],
    result: "PASS",
    review: { reviewer: "Temporary QA", method: "automated_checks", approved: true, criteria_results: ["The challenge is linked to its skill."].map(criterion => ({ criterion, passed: true })) },
    reason: "Temporary test record only.",
    environment: { platform: "GitHub Actions", runtime: "Node.js", runtime_version: "22" },
    artifact_refs: ["qa/evidence/README.md"]
  };
  try {
    await writeFile(recordPath, JSON.stringify(record, null, 2));
    const run = spawnSync(process.execPath, [reconciler], { cwd: root, encoding: "utf8" });
    assert.equal(run.status, 0, run.stderr + run.stdout);
    const report = JSON.parse(await (await import("node:fs/promises")).readFile(reportPath, "utf8"));
    assert.equal(report.totals.agent_pass, 0);
    assert.equal(report.totals.fixture_records, 1);
    assert.equal(report.challenges[0].status, "FIXTURE_ONLY");
  } finally {
    await rm(dir, { recursive: true, force: true });
    spawnSync(process.execPath, [reconciler], { cwd: root, encoding: "utf8" });
  }
});

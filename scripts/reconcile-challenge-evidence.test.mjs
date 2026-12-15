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
    acceptance_criteria: challenge.acceptance_criteria,
    result: "PASS",
    review: { reviewer: "Temporary QA", method: "automated_checks", approved: true, criteria_results: challenge.acceptance_criteria.map(criterion => ({ criterion, passed: true })) },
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


test("preserves one verified agent PASS when a later retry is BLOCKED", async () => {
  const { readFile, mkdtemp, writeFile, rm } = await import("node:fs/promises");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  const challenge = manifest.cases[0];
  const dir = await mkdtemp(join(evidenceRoot, ".reconcile-pass-test-"));
  const criteriaReview = {
    reviewer: "Independent evaluator",
    method: "independent_model",
    approved: true,
    criteria_results: challenge.acceptance_criteria.map(criterion => ({ criterion, passed: true }))
  };
  const base = {
    challenge_id: challenge.id,
    skill_path: challenge.skill_path,
    skill_revision: "0000000000000000000000000000000000000000",
    input: { task: challenge.task },
    output: { outcome: "recorded" },
    acceptance_criteria: challenge.acceptance_criteria,
    environment: { platform: "CI test", model: "reviewed-agent", model_version: "1.0" },
    artifact_refs: ["qa/evidence/README.md"]
  };
  try {
    await writeFile(join(dir, "pass.json"), JSON.stringify({
      ...base,
      case_id: "SB-AGENT-800001",
      execution_type: "agent_skill_execution",
      timestamp_utc: "2026-12-15T00:00:00Z",
      result: "PASS",
      reason: "All challenge criteria independently reviewed.",
      review: criteriaReview
    }));
    await writeFile(join(dir, "blocked.json"), JSON.stringify({
      ...base,
      case_id: "SB-AGENT-800002",
      execution_type: "agent_skill_execution",
      timestamp_utc: "2026-12-15T00:01:00Z",
      result: "BLOCKED",
      reason: "A later retry could not run.",
      review: null
    }));
    const validate = spawnSync(process.execPath, [join(root, "scripts", "validate-evidence.mjs")], { cwd: root, encoding: "utf8" });
    assert.equal(validate.status, 0, validate.stderr + validate.stdout);
    const run = spawnSync(process.execPath, [reconciler], { cwd: root, encoding: "utf8" });
    assert.equal(run.status, 0, run.stderr + run.stdout);
    const report = JSON.parse(await (await import("node:fs/promises")).readFile(reportPath, "utf8"));
    assert.equal(report.challenges[0].status, "PASS");
    assert.equal(report.skills.find(x => x.skill_path === challenge.skill_path).agent_pass, 1);
  } finally {
    await rm(dir, { recursive: true, force: true });
    spawnSync(process.execPath, [reconciler], { cwd: root, encoding: "utf8" });
  }
});


test("rejects evidence whose acceptance criteria differ from its challenge", async () => {
  const { readFile, mkdtemp, writeFile, rm } = await import("node:fs/promises");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  const challenge = manifest.cases[0];
  const dir = await mkdtemp(join(evidenceRoot, ".reconcile-mismatch-test-"));
  try {
    await writeFile(join(dir, "mismatch.json"), JSON.stringify({
      case_id: "SB-TST-9101",
      challenge_id: challenge.id,
      execution_type: "automated_fixture_test",
      skill_path: challenge.skill_path,
      skill_revision: "0000000000000000000000000000000000000000",
      timestamp_utc: "2026-12-15T00:00:00Z",
      input: { task: challenge.task },
      output: { outcome: "mismatch" },
      acceptance_criteria: ["A deliberately incorrect criterion."],
      result: "FAIL",
      reason: "Negative reconciliation test.",
      environment: { platform: "CI", runtime: "Node.js", runtime_version: "22" },
      artifact_refs: ["qa/evidence/README.md"]
    }));
    const run = spawnSync(process.execPath, [reconciler], { cwd: root, encoding: "utf8" });
    assert.equal(run.status, 1);
    assert.match(run.stderr, /acceptance_criteria do not match challenge/);
  } finally {
    await rm(dir, { recursive: true, force: true });
    spawnSync(process.execPath, [reconciler], { cwd: root, encoding: "utf8" });
  }
});

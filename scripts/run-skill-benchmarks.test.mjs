import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const root = process.cwd();
const runner = join(root, "scripts", "run-skill-benchmarks.mjs");

test("defaults to a read-only plan and does not require provider credentials", () => {
  const result = spawnSync(process.execPath, [runner, "--limit=2"], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, SKILL_RUN_APPROVED: "", SKILL_AGENT_ADAPTER: "" }
  });
  assert.equal(result.status, 0, result.stderr + result.stdout);
  assert.match(result.stdout, /PLAN ONLY/);
  assert.match(result.stdout, /Selected 2 resumable challenges/);
});


test("refuses execution without explicit approval", () => {
  const result = spawnSync(process.execPath, [runner, "--execute", "--limit=1"], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, SKILL_RUN_APPROVED: "", SKILL_AGENT_ADAPTER: "" }
  });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Execution refused.*SKILL_RUN_APPROVED=YES/);
});

test("rejects adapters outside scripts/providers", () => {
  const result = spawnSync(process.execPath, [runner, "--execute", "--limit=1"], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, SKILL_RUN_APPROVED: "YES", SKILL_AGENT_ADAPTER: "scripts/run-skill-benchmarks.mjs" }
  });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Adapter must be located under scripts\/providers/);
});

test("skips a challenge that already has an agent PASS when resuming", async () => {
  const { readFile, mkdtemp, writeFile, rm } = await import("node:fs/promises");
  const { join } = await import("node:path");
  const manifest = JSON.parse(await readFile(join(root, "qa", "generated", "skill-challenges.json"), "utf8"));
  const first = manifest.cases[0];
  const second = manifest.cases[1];
  const dir = await mkdtemp(join(root, "qa", "evidence", ".runner-resume-test-"));
  try {
    await writeFile(join(dir, "pass.json"), JSON.stringify({
      case_id: "SB-AGENT-999999",
      challenge_id: first.id,
      execution_type: "agent_skill_execution",
      result: "PASS"
    }));
    const result = spawnSync(process.execPath, [runner, "--limit=1"], { cwd: root, encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr + result.stdout);
    assert.doesNotMatch(result.stdout, new RegExp(first.id));
    assert.match(result.stdout, new RegExp(second.id));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

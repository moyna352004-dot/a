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

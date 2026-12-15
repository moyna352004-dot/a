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


test("spread plan gives first-pass coverage to all 67 skills", () => {
  const result = spawnSync(process.execPath, [runner, "--limit=67", "--spread"], {
    cwd: root,
    encoding: "utf8"
  });
  assert.equal(result.status, 0, result.stderr + result.stdout);
  const selectedPaths = result.stdout.split("\n")
    .filter(line => line.includes(" | "))
    .map(line => line.split(" | ")[1].trim());
  assert.equal(selectedPaths.length, 67);
  assert.equal(new Set(selectedPaths).size, 67);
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

test("rejects provider adapter symlinks that escape scripts/providers", async () => {
  const { mkdir, symlink, unlink } = await import("node:fs/promises");
  const providerDir = join(root, "scripts", "providers");
  const linkPath = join(providerDir, "test-symlink-escape.mjs");
  await mkdir(providerDir, { recursive: true });
  await symlink(runner, linkPath);
  try {
    const result = spawnSync(process.execPath, [runner, "--execute", "--limit=1"], {
      cwd: root,
      encoding: "utf8",
      env: { ...process.env, SKILL_RUN_APPROVED: "YES", SKILL_AGENT_ADAPTER: "scripts/providers/test-symlink-escape.mjs" }
    });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Adapter symlinks must resolve inside scripts\/providers/);
  } finally {
    await unlink(linkPath).catch(() => {});
  }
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


test("converts a provider-declared PASS without independent review to BLOCKED", async () => {
  const { readFile, readdir, writeFile, rm } = await import("node:fs/promises");
  const { join } = await import("node:path");
  const manifest = JSON.parse(await readFile(join(root, "qa", "generated", "skill-challenges.json"), "utf8"));
  const challenge = manifest.cases[0];
  const challengeId = challenge.id;
  const providerDir = join(root, "scripts", "providers");
  const adapterPath = join(providerDir, "test-no-review.mjs");
  const evidenceRoot = join(root, "qa", "evidence");
  await writeFile(adapterPath, [
    'export const metadata = { model: "test-model", model_version: "test-version", platform: "CI test" };',
    'export async function runChallenge() { return { output: { sample: "completed" }, result: "PASS", reason: "Deliberately missing independent review." }; }'
  ].join("\n"));
  try {
    const result = spawnSync(process.execPath, [runner, "--execute", "--limit=1"], {
      cwd: root,
      encoding: "utf8",
      env: { ...process.env, SKILL_RUN_APPROVED: "YES", SKILL_AGENT_ADAPTER: "scripts/providers/test-no-review.mjs", GITHUB_SHA: "0000000000000000000000000000000000000000" }
    });
    assert.equal(result.status, 0, result.stderr + result.stdout);
    assert.match(result.stdout, /=> BLOCKED/);
    let found = 0;
    const evidenceDir = join(evidenceRoot, ...challenge.skill_path.split("/"));
    for (const file of await readdir(evidenceDir)) {
      if (!file.endsWith(".json")) continue;
      const path = join(evidenceDir, file);
      const record = JSON.parse(await readFile(path, "utf8"));
      if (record.challenge_id === challengeId && record.execution_type === "agent_skill_execution") {
        assert.equal(record.result, "BLOCKED");
        assert.match(record.reason, /independent review did not approve/);
        await rm(path, { force: true });
        for (const artifact of record.artifact_refs || []) await rm(join(root, artifact), { force: true });
        found++;
      }
    }
    assert.equal(found, 1);
  } finally {
    await rm(adapterPath, { force: true });
    const validatorCheck = spawnSync(process.execPath, [join(root, "scripts", "validate-evidence.mjs")], { cwd: root, encoding: "utf8" });
    assert.equal(validatorCheck.status, 0, validatorCheck.stderr + validatorCheck.stdout);
    const reconcileCheck = spawnSync(process.execPath, [join(root, "scripts", "reconcile-challenge-evidence.mjs")], { cwd: root, encoding: "utf8" });
    assert.equal(reconcileCheck.status, 0, reconcileCheck.stderr + reconcileCheck.stdout);
  }
});

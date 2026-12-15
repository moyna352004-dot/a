import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = process.cwd();
const manifestPath = root + "/qa/generated/skill-challenges.json";
let manifest;

test("benchmark pack contains 67 skills and 3350 distinct unexecuted challenges", async () => {
  manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  assert.equal(manifest.skill_count, 67);
  assert.equal(manifest.cases_per_skill, 50);
  assert.equal(manifest.total_cases, 3350);
  assert.equal(manifest.cases.length, 3350);
  assert.equal(new Set(manifest.cases.map(x => x.id)).size, 3350);
  assert.equal(new Set(manifest.cases.map(x => x.task)).size, 3350);
  assert.equal(new Set(manifest.skills.map(x => x.skill_path)).size, 67);
});

test("every skill has 50 challenges with mapped skill-specific acceptance checks", async () => {
  manifest ||= JSON.parse(await readFile(manifestPath, "utf8"));
  const bySkill = new Map();
  for (const challenge of manifest.cases) {
    const list = bySkill.get(challenge.skill_path) || [];
    list.push(challenge);
    bySkill.set(challenge.skill_path, list);
    assert.ok(challenge.skill_specific_checks.length >= 2, challenge.id);
    for (const check of challenge.skill_specific_checks) {
      assert.ok(challenge.acceptance_criteria.includes(check), challenge.id + " missing acceptance check");
      assert.ok(challenge.task.includes(check), challenge.id + " missing task check");
    }
    assert.equal(challenge.execution_status, "NOT_RUN");
    assert.equal(challenge.evidence, null);
    assert.ok(!challenge.skill_path.startsWith("skills/"));
    assert.ok(!challenge.skill_path.endsWith("/SKILL.md"));
  }
  assert.equal(bySkill.size, 67);
  for (const [skill, challenges] of bySkill) {
    assert.equal(challenges.length, 50, skill);
    assert.deepEqual(
      challenges.reduce((acc, x) => (acc[x.level]++, acc), { foundation: 0, applied: 0, advanced: 0 }),
      { foundation: 15, applied: 20, advanced: 15 }
    );
  }
});

test("each challenge skill path agrees with the manifest skill inventory", async () => {
  manifest ||= JSON.parse(await readFile(manifestPath, "utf8"));
  const inventory = new Set(manifest.skills.map(x => x.skill_path));
  for (const challenge of manifest.cases) assert.ok(inventory.has(challenge.skill_path), challenge.id);
});

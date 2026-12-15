import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";

const root = process.cwd();
const manifestPath = join(root, "qa", "generated", "skill-challenges.json");
const evidenceRoot = join(root, "qa", "evidence");
const outputPath = join(root, "qa", "generated", "challenge-evidence-status.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const errors = [];
const cases = new Map(manifest.cases.map(item => [item.id, item]));
const evidenceByChallenge = new Map();
let evidenceRecordCount = 0;

async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== "artifacts") files.push(...await walk(path));
    else if (entry.isFile() && entry.name.endsWith(".json") && !entry.name.endsWith(".schema.json")) files.push(path);
  }
  return files;
}

let files = [];
try { files = await walk(evidenceRoot); }
catch (error) { if (error.code !== "ENOENT") throw error; }

for (const file of files) {
  let parsed;
  try { parsed = JSON.parse(await readFile(file, "utf8")); }
  catch (error) { errors.push(relative(root, file) + ": invalid JSON: " + error.message); continue; }
  for (const record of Array.isArray(parsed) ? parsed : [parsed]) {
    evidenceRecordCount++;
    if (!record || typeof record !== "object") { errors.push(relative(root, file) + ": evidence item is not an object"); continue; }
    const challenge = cases.get(record.challenge_id);
    if (!challenge) { errors.push(relative(root, file) + ": unknown challenge_id " + record.challenge_id); continue; }
    if (record.skill_path !== challenge.skill_path) {
      errors.push(relative(root, file) + ": skill_path does not match challenge " + record.challenge_id);
      continue;
    }
    if (JSON.stringify(record.acceptance_criteria) !== JSON.stringify(challenge.acceptance_criteria)) {
      errors.push(relative(root, file) + ": acceptance_criteria do not match challenge " + record.challenge_id);
      continue;
    }
    const prior = evidenceByChallenge.get(record.challenge_id) || [];
    prior.push(record);
    evidenceByChallenge.set(record.challenge_id, prior);
  }
}

const perSkill = new Map();
for (const skill of manifest.skills) {
  perSkill.set(skill.name, {
    skill: skill.name,
    skill_path: skill.skill_path,
    challenge_specs: skill.case_count,
    agent_pass: 0,
    agent_fail: 0,
    agent_blocked: 0,
    fixture_records: 0,
    human_review_records: 0,
    not_run: 0
  });
}

const reconciled = manifest.cases.map(item => {
  const records = evidenceByChallenge.get(item.id) || [];
  const agentRecords = records.filter(x => x.execution_type === "agent_skill_execution");
  const fixtureRecords = records.filter(x => x.execution_type === "automated_fixture_test");
  const humanRecords = records.filter(x => x.execution_type === "human_review");
  const chronologicalAgents = [...agentRecords].sort((a,b) => String(a.timestamp_utc).localeCompare(String(b.timestamp_utc)));
  const latestAgent = chronologicalAgents.at(-1) || null;
  const latestNonBlocked = chronologicalAgents.filter(x => x.result !== "BLOCKED").at(-1) || null;
  const latest = chronologicalAgents.find(x => x.result === "PASS") || latestNonBlocked || latestAgent;
  const row = perSkill.get(item.skill);
  let status = "NOT_RUN";
  if (latest?.execution_type === "agent_skill_execution") {
    status = latest.result;
    if (latest.result === "PASS") row.agent_pass++;
    else if (latest.result === "FAIL") row.agent_fail++;
    else if (latest.result === "BLOCKED") row.agent_blocked++;
  } else if (fixtureRecords.length || humanRecords.length) {
    status = fixtureRecords.length ? "FIXTURE_ONLY" : "HUMAN_REVIEW_ONLY";
    row.fixture_records += fixtureRecords.length;
    row.human_review_records += humanRecords.length;
  } else {
    row.not_run++;
  }
  if (latestAgent) {
    row.fixture_records += fixtureRecords.length;
    row.human_review_records += humanRecords.length;
  }
  return {
    challenge_id: item.id,
    skill: item.skill,
    skill_path: item.skill_path,
    attempt: item.attempt,
    status,
    latest_evidence_case_id: latest?.case_id ?? null,
    latest_result: latest?.result ?? null,
    latest_execution_type: latest?.execution_type ?? null,
    latest_timestamp_utc: latest?.timestamp_utc ?? null
  };
});

if (errors.length) {
  console.error("Challenge/evidence reconciliation failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  const report = {
    generated_at: new Date().toISOString(),
    challenge_specifications: manifest.total_cases,
    evidence_records: evidenceRecordCount,
    mastery_rule: "A challenge counts once toward agent mastery when it has at least one validated agent_skill_execution PASS. Later BLOCKED retries do not erase an established PASS. Fixture tests and human reviews remain separately reported.",
    totals: {
      agent_pass: [...perSkill.values()].reduce((n,x)=>n+x.agent_pass,0),
      agent_fail: [...perSkill.values()].reduce((n,x)=>n+x.agent_fail,0),
      agent_blocked: [...perSkill.values()].reduce((n,x)=>n+x.agent_blocked,0),
      fixture_records: [...perSkill.values()].reduce((n,x)=>n+x.fixture_records,0),
      human_review_records: [...perSkill.values()].reduce((n,x)=>n+x.human_review_records,0),
      not_run: [...perSkill.values()].reduce((n,x)=>n+x.not_run,0)
    },
    skills: [...perSkill.values()],
    challenges: reconciled
  };
  await mkdir(join(root, "qa", "generated"), { recursive: true });
  await writeFile(outputPath, JSON.stringify(report, null, 2) + "\n");
  console.log("Reconciled " + reconciled.length + " challenge specifications. Agent PASS=" + report.totals.agent_pass + ", fixture-only=" + report.totals.fixture_records + ", NOT_RUN=" + report.totals.not_run + ". No fixture or review result was promoted to agent mastery.");
}

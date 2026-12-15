import { readdir, readFile, mkdir, writeFile, stat, realpath } from "node:fs/promises";
import { join, resolve, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { randomInt } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";

const root = process.cwd();
const manifestPath = join(root, "qa", "generated", "skill-challenges.json");
const evidenceRoot = join(root, "qa", "evidence");
const args = process.argv.slice(2);
const execute = args.includes("--execute");
const limitArg = args.find(x => x.startsWith("--limit="));
const limit = limitArg ? Number(limitArg.slice(8)) : 5;
const skillArg = args.find(x => x.startsWith("--skill="));
const requestedSkill = skillArg?.slice(8);

if (!Number.isInteger(limit) || limit < 1 || limit > 67) throw new Error("--limit must be an integer from 1 to 67.");

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
if (execute) {
  const preflight = spawnSync(process.execPath, [join(root, "scripts", "validate-evidence.mjs")], { cwd: root, encoding: "utf8" });
  process.stdout.write(preflight.stdout || "");
  process.stderr.write(preflight.stderr || "");
  if (preflight.status !== 0) throw new Error("Existing evidence is invalid; refusing to resume or append executions.");
}
const skillByPath = new Map();
for (const skill of manifest.skills) skillByPath.set(skill.skill_path, skill);

async function walk(dir) {
  const files = [];
  try {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) files.push(...await walk(path));
      else if (entry.isFile() && entry.name.endsWith(".json") && !entry.name.endsWith(".schema.json")) files.push(path);
    }
  } catch (error) { if (error.code !== "ENOENT") throw error; }
  return files;
}

const existing = [];
for (const file of await walk(evidenceRoot)) {
  const parsed = JSON.parse(await readFile(file, "utf8"));
  existing.push(...(Array.isArray(parsed) ? parsed : [parsed]));
}
const passed = new Set(existing.filter(x => x?.execution_type === "agent_skill_execution" && x.result === "PASS").map(x => x.challenge_id));
let candidates = manifest.cases.filter(x => !passed.has(x.id));
if (requestedSkill) candidates = candidates.filter(x => x.skill_path === requestedSkill || x.skill === requestedSkill);
if (args.includes("--spread") && !requestedSkill) {
  const bySkill = new Map();
  for (const item of candidates) {
    const group = bySkill.get(item.skill_path) || [];
    group.push(item);
    bySkill.set(item.skill_path, group);
  }
  const spread = [];
  const groups = [...bySkill.values()];
  for (let round = 0; spread.length < limit; round++) {
    let added = false;
    for (const group of groups) {
      if (group[round]) {
        spread.push(group[round]);
        added = true;
        if (spread.length >= limit) break;
      }
    }
    if (!added) break;
  }
  candidates = spread;
} else {
  candidates = candidates.slice(0, limit);
}

if (!execute) {
  console.log("PLAN ONLY — no model/provider call and no evidence written.");
  for (const item of candidates) console.log(item.id + " | " + item.skill_path + " | " + item.level + " | " + item.task);
  console.log("Selected " + candidates.length + " resumable challenges. Use --execute plus explicit provider approval to run.");
  process.exit(0);
}

if (process.env.SKILL_RUN_APPROVED !== "YES") throw new Error("Execution refused. Set SKILL_RUN_APPROVED=YES only after approving provider usage and any cost.");
const adapterRel = process.env.SKILL_AGENT_ADAPTER;
if (!adapterRel) throw new Error("Execution refused. SKILL_AGENT_ADAPTER must point to an adapter inside scripts/providers/.");
const providerRootPath = resolve(root, "scripts", "providers");
const adapterPath = resolve(root, adapterRel);
if (!adapterPath.startsWith(providerRootPath + sep)) throw new Error("Adapter must be located under scripts/providers/.");
const providerRootReal = await realpath(providerRootPath);
const adapterPathReal = await realpath(adapterPath);
if (!adapterPathReal.startsWith(providerRootReal + sep)) throw new Error("Adapter symlinks must resolve inside scripts/providers/.");
const adapterInfo = await stat(adapterPathReal);
if (!adapterInfo.isFile()) throw new Error("Provider adapter must resolve to a regular file.");
const adapter = await import(pathToFileURL(adapterPath).href);
if (typeof adapter.runChallenge !== "function" || !adapter.metadata?.model || !adapter.metadata?.model_version) {
  throw new Error("Adapter must export metadata.model, metadata.model_version, and async runChallenge({ challenge, skillMarkdown }).");
}
if (!candidates.length) {
  console.log("No eligible challenges selected. All selected challenges already have an agent PASS or no matching skill exists.");
  process.exit(0);
}

let revision = process.env.GITHUB_SHA;
if (!revision) revision = execFileSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).trim();
if (!/^[a-f0-9]{40}$/.test(revision)) throw new Error("Could not determine a valid 40-character skill revision SHA.");

const usedIds = new Set(existing.map(x => x?.case_id).filter(Boolean));
function newCaseId() {
  for (let tries = 0; tries < 1000; tries++) {
    const id = "SB-AGENT-" + String(randomInt(0, 1000000)).padStart(6, "0");
    if (!usedIds.has(id)) { usedIds.add(id); return id; }
  }
  throw new Error("Unable to allocate a unique evidence case ID.");
}
function nonempty(value) {
  if (typeof value === "string") return value.trim().length > 0;
  return value && typeof value === "object" && !Array.isArray(value) && Object.keys(value).length > 0;
}
function reviewedPass(review, criteria) {
  if (!review || review.approved !== true || typeof review.reviewer !== "string" || !review.reviewer.trim() || !["independent_model","human","automated_checks"].includes(review.method)) return false;
  if (review.method === "independent_model" && review.reviewer === adapter.metadata.model) return false;
  if (!Array.isArray(review.criteria_results)) return false;
  const passedCriteria = new Set(review.criteria_results.filter(x => x?.passed === true).map(x => x.criterion));
  return criteria.every(x => passedCriteria.has(x));
}

for (const challenge of candidates) {
  const skill = skillByPath.get(challenge.skill_path);
  if (!skill) throw new Error("Challenge references unknown skill path: " + challenge.skill_path);
  const skillMarkdown = await readFile(join(root, skill.skill_file_path), "utf8");
  let response;
  try {
    response = await adapter.runChallenge({ challenge, skillMarkdown });
  } catch (error) {
    response = { output: { error: String(error) }, result: "BLOCKED", reason: "Provider adapter threw an error: " + String(error) };
  }
  let result = ["PASS","FAIL","BLOCKED"].includes(response?.result) ? response.result : "BLOCKED";
  let reason = typeof response?.reason === "string" && response.reason.trim() ? response.reason : "Provider returned no reason.";
  if (!nonempty(response?.output)) {
    result = "BLOCKED";
    reason = "Provider returned an empty output; no PASS can be recorded.";
  }
  if (result === "PASS" && !reviewedPass(response.review, challenge.acceptance_criteria)) {
    result = "BLOCKED";
    reason = "Provider proposed PASS but independent review did not approve every acceptance criterion.";
  }

  const caseId = newCaseId();
  const artifactRel = "qa/evidence/artifacts/" + challenge.id + "__" + caseId + ".json";
  const artifactPath = join(root, artifactRel);
  await mkdir(join(root, "qa", "evidence", "artifacts"), { recursive: true });
  await writeFile(artifactPath, JSON.stringify({
    challenge_id: challenge.id,
    skill_path: challenge.skill_path,
    task: challenge.task,
    output: response?.output ?? null,
    review: response?.review ?? null,
    provider_reason: response?.reason ?? null
  }, null, 2) + "\n");

  const evidence = {
    case_id: caseId,
    challenge_id: challenge.id,
    execution_type: "agent_skill_execution",
    skill_path: challenge.skill_path,
    skill_revision: revision,
    timestamp_utc: new Date().toISOString(),
    input: { task: challenge.task, context: challenge.context, level: challenge.level },
    output: { artifact: artifactRel, summary: response?.summary ?? "See output artifact." },
    acceptance_criteria: challenge.acceptance_criteria,
    result,
    reason,
    environment: {
      platform: adapter.metadata.platform || process.platform,
      model: adapter.metadata.model,
      model_version: adapter.metadata.model_version,
      runtime: "Node.js",
      runtime_version: process.version,
      commit_sha: revision
    },
    artifact_refs: [artifactRel],
    review: response?.review ?? null
  };
  const evidenceDir = join(evidenceRoot, challenge.skill_path);
  await mkdir(evidenceDir, { recursive: true });
  await writeFile(join(evidenceDir, caseId + ".json"), JSON.stringify(evidence, null, 2) + "\n");
  console.log(challenge.id + " => " + result + " (" + caseId + ")");
}

for (const script of ["validate-evidence.mjs", "reconcile-challenge-evidence.mjs"]) {
  const check = spawnSync(process.execPath, [join(root, "scripts", script)], { cwd: root, encoding: "utf8" });
  process.stdout.write(check.stdout || "");
  process.stderr.write(check.stderr || "");
  if (check.status !== 0) throw new Error(script + " failed after execution; inspect evidence before updating ledger.");
}

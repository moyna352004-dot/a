import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

const root = process.cwd();
const evidenceRoot = join(root, "qa", "evidence");
const skillRoot = join(root, "skills");
const errors = [];
const skillPaths = new Set();

async function walkSkills(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walkSkills(path);
    else if (entry.isFile() && entry.name === "SKILL.md") {
      skillPaths.add(relative(skillRoot, path).replaceAll("\\", "/").replace(/\/SKILL\.md$/, ""));
    }
  }
}
async function walkEvidence(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== "artifacts") files.push(...await walkEvidence(path));
    else if (entry.isFile() && entry.name.endsWith(".json") && !entry.name.endsWith(".schema.json")) files.push(path);
  }
  return files;
}

await walkSkills(skillRoot);
let files = [];
try { files = await walkEvidence(evidenceRoot); }
catch (error) { if (error.code !== "ENOENT") throw error; }
const seen = new Map();
const totals = { records: 0, agent_skill_execution: 0, automated_fixture_test: 0, human_review: 0, PASS: 0, FAIL: 0, BLOCKED: 0 };

function fail(file, message) { errors.push(relative(root, file) + ": " + message); }
function nonempty(value) {
  if (typeof value === "string") return value.trim().length > 0;
  if (value && typeof value === "object" && !Array.isArray(value)) return Object.keys(value).length > 0;
  return false;
}

for (const file of files) {
  let records;
  try {
    const parsed = JSON.parse(await readFile(file, "utf8"));
    records = Array.isArray(parsed) ? parsed : [parsed];
  } catch (error) {
    fail(file, "invalid JSON: " + error.message);
    continue;
  }
  for (const record of records) {
    totals.records++;
    if (!record || typeof record !== "object" || Array.isArray(record)) {
      fail(file, "each record must be a JSON object");
      continue;
    }
    const required = ["case_id","challenge_id","execution_type","skill_path","skill_revision","timestamp_utc","input","output","acceptance_criteria","result","reason","environment","artifact_refs"];
    for (const key of required) if (!(key in record)) fail(file, "missing required field " + key);
    if (typeof record.challenge_id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9]{2}$/.test(record.challenge_id)) fail(file, "invalid challenge_id");
    if (typeof record.case_id !== "string" || !/^SB-[A-Z0-9]{2,12}-[0-9]{2,6}$/.test(record.case_id)) fail(file, "invalid case_id");
    else if (seen.has(record.case_id)) fail(file, "duplicate case_id " + record.case_id + " (also in " + seen.get(record.case_id) + ")");
    else seen.set(record.case_id, relative(root, file));
    if (!["agent_skill_execution","automated_fixture_test","human_review"].includes(record.execution_type)) fail(file, "invalid execution_type");
    else totals[record.execution_type]++;
    if (!skillPaths.has(record.skill_path)) fail(file, "unknown skill_path " + record.skill_path);
    if (typeof record.skill_revision !== "string" || !/^[a-f0-9]{40}$/.test(record.skill_revision)) fail(file, "skill_revision must be a 40-character lowercase commit SHA");
    if (typeof record.timestamp_utc !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/.test(record.timestamp_utc) || Number.isNaN(Date.parse(record.timestamp_utc))) fail(file, "timestamp_utc must be a valid ISO-8601 UTC timestamp ending in Z");
    if (!nonempty(record.input)) fail(file, "input must be a non-empty string or object");
    if (!nonempty(record.output)) fail(file, "output must be a non-empty string or object");
    if (!Array.isArray(record.acceptance_criteria) || record.acceptance_criteria.length === 0 || record.acceptance_criteria.some(x => typeof x !== "string" || !x.trim())) fail(file, "acceptance_criteria must be a non-empty array of non-empty strings");
    if (!["PASS","FAIL","BLOCKED"].includes(record.result)) fail(file, "result must be PASS, FAIL, or BLOCKED");
    else totals[record.result]++;
    if (typeof record.reason !== "string" || !record.reason.trim()) fail(file, "reason must be a non-empty string");
    if (record.review !== undefined && record.review !== null) {
      const review = record.review;
      if (typeof review !== "object" || Array.isArray(review)) fail(file, "review must be an object or null");
      else {
        if (typeof review.reviewer !== "string" || !review.reviewer.trim()) fail(file, "review.reviewer is required");
        if (!["independent_model","human","automated_checks"].includes(review.method)) fail(file, "review.method must identify an independent reviewer");
        if (review.method === "independent_model" && review.reviewer === record.environment?.model) fail(file, "independent reviewer must differ from the executing model");
        if (typeof review.approved !== "boolean") fail(file, "review.approved must be boolean");
        if (!Array.isArray(review.criteria_results)) fail(file, "review.criteria_results must be an array");
        else for (const item of review.criteria_results) {
          if (!item || typeof item.criterion !== "string" || typeof item.passed !== "boolean") fail(file, "each review criterion result needs criterion and passed");
        }
      }
    }
    if (record.result === "PASS") {
      const review = record.review;
      if (!review || review.approved !== true || !["independent_model","human","automated_checks"].includes(review.method) || typeof review.reviewer !== "string" || !review.reviewer.trim()) fail(file, "PASS requires an approved independent review");
      else {
        const passed = new Set((review.criteria_results || []).filter(x => x?.passed === true).map(x => x.criterion));
        if (!Array.isArray(record.acceptance_criteria) || !record.acceptance_criteria.every(x => passed.has(x))) fail(file, "PASS review must explicitly pass every acceptance criterion");
      }
    }
    if (!record.environment || typeof record.environment !== "object" || Array.isArray(record.environment) || typeof record.environment.platform !== "string" || !record.environment.platform.trim()) fail(file, "environment.platform is required");
    if (record.execution_type === "agent_skill_execution" && (!record.environment.model || !record.environment.model_version)) fail(file, "agent_skill_execution requires environment.model and environment.model_version");
    if (record.execution_type === "automated_fixture_test" && (!record.environment.runtime || !record.environment.runtime_version)) fail(file, "automated_fixture_test requires environment.runtime and environment.runtime_version");
    if (!Array.isArray(record.artifact_refs) || record.artifact_refs.length === 0 || record.artifact_refs.some(x => typeof x !== "string" || !x.trim())) fail(file, "artifact_refs must contain at least one repository-relative artifact path");
    else {
      for (const artifact of record.artifact_refs) {
        if (artifact.startsWith("/") || artifact.split("/").includes("..")) { fail(file, "unsafe artifact path " + artifact); continue; }
        try { await stat(resolve(root, artifact)); }
        catch { fail(file, "artifact does not exist: " + artifact); }
      }
    }
  }
}

if (errors.length) {
  console.error("Evidence validation failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("Evidence validation passed: " + totals.records + " structured records; " + totals.agent_skill_execution + " agent executions, " + totals.automated_fixture_test + " automated fixture tests, " + totals.human_review + " human reviews; PASS=" + totals.PASS + ", FAIL=" + totals.FAIL + ", BLOCKED=" + totals.BLOCKED + ".");
  if (totals.records === 0) console.log("No structured evidence records exist yet; no mastery credit is implied.");
}

import { readdir, readFile } from "node:fs/promises";
import { join, relative, resolve, dirname } from "node:path";
import { stat } from "node:fs/promises";

const root = process.cwd();
const skillRoot = join(root, "skills");
const indexPath = join(root, "SKILLS_INDEX.md");
const errors = [];
const skills = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.isFile() && entry.name === "SKILL.md") {
      const content = await readFile(path, "utf8");
      skills.push({ path: relative(root, path).replaceAll("\\", "/"), content });
    }
  }
}

await walk(skillRoot);

const names = new Set();
for (const skill of skills) {
  const frontmatter = skill.content.match(/^---\n([\s\S]*?)\n---\n/);
  if (!frontmatter) {
    errors.push(`${skill.path}: missing YAML frontmatter`);
    continue;
  }

  const name = frontmatter[1].match(/^name:\s*([a-z0-9-]+)$/m)?.[1];
  const description = frontmatter[1].match(/^description:\s*(.+)$/m)?.[1];
  if (!name) errors.push(`${skill.path}: missing or invalid name`);
  else if (names.has(name)) errors.push(`${skill.path}: duplicate skill name "${name}"`);
  else names.add(name);

  if (!description || description.length < 20) errors.push(`${skill.path}: missing/short description`);
  for (const heading of ["## Inputs", "## Workflow", "## Output contract", "## Quality and safety gate"]) {
    if (!skill.content.includes(heading)) errors.push(`${skill.path}: missing section "${heading}"`);
  }

  const workflowSection = skill.content.match(/## Workflow\s*([\s\S]*?)(?=\n## |$)/);
  const workflowSteps = workflowSection ? [...workflowSection[1].matchAll(/(?<![:\d])\b(\d+)\.\s+/g)].map(match => Number(match[1])) : [];
  if (workflowSteps.length < 5) errors.push(`${skill.path}: workflow must define at least five numbered steps`);
  if (workflowSteps.some((step, index) => step !== index + 1)) errors.push(`${skill.path}: workflow steps must be numbered sequentially from 1`);
  for (const section of ["## Output contract", "## Quality and safety gate"]) {
    const body = skill.content.split(section)[1]?.split(/\n## /)[0]?.trim() ?? "";
    if (body.length < 40) errors.push(`${skill.path}: section "${section}" is too brief to guide verification`);
  }
  if (/^\s*\d+\.\s*\d+\./m.test(skill.content)) {
    errors.push(`${skill.path}: malformed duplicated step numbering`);
  }
  if (/\.\.(?:\s|$)/m.test(skill.content)) {
    errors.push(`${skill.path}: suspicious repeated terminal punctuation`);
  }
  if (/\b(?:TODO|TBD|lorem ipsum)\b|<insert[^>]*>/i.test(skill.content)) {
    errors.push(`${skill.path}: unresolved placeholder text`);
  }
}

if (skills.length !== 67) errors.push(`Expected 67 SKILL.md files (61 specialist + 6 shared), found ${skills.length}`);

const index = await readFile(indexPath, "utf8");
const indexedPaths = [...index.matchAll(/\]\((skills\/[^)]+\/SKILL\.md)\)/g)].map(match => match[1]);
for (const path of indexedPaths) {
  if (!skills.some(skill => skill.path === path)) errors.push(`SKILLS_INDEX.md: broken skill link ${path}`);
}
for (const skill of skills) {
  const indexed = indexedPaths.includes(skill.path);
  if (!indexed) errors.push(`SKILLS_INDEX.md: skill missing from index ${skill.path}`);
}

// Validate relative Markdown links across the repository so documentation cannot silently drift.
const markdownFiles = [];
async function walkMarkdown(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walkMarkdown(path);
    else if (entry.isFile() && entry.name.endsWith(".md")) markdownFiles.push(path);
  }
}
await walkMarkdown(root);

for (const file of markdownFiles) {
  const content = await readFile(file, "utf8");
  const links = [...content.matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)];
  for (const match of links) {
    const rawTarget = match[1];
    if (/^(?:https?:|mailto:|tel:|#)/i.test(rawTarget)) continue;
    const target = decodeURIComponent(rawTarget.split("#")[0].split("?")[0]);
    if (!target) continue;
    const resolved = resolve(dirname(file), target);
    try {
      await stat(resolved);
    } catch {
      errors.push(`${relative(root, file)}: broken relative Markdown link "${rawTarget}"`);
    }
  }
}


// Reconcile the machine-readable execution ledger with the Markdown register.
// Challenge specifications are not executions; only recorded per-skill outcomes count.
const ledgerPath = join(root, "qa", "skill-execution-status.json");
const registerPath = join(root, "qa", "SKILL_EXECUTION_STATUS.md");
try {
  const ledger = JSON.parse(await readFile(ledgerPath, "utf8"));
  const register = await readFile(registerPath, "utf8");
  const ledgerSkills = Array.isArray(ledger.skills) ? ledger.skills : [];
  const skillNames = new Set(skills.map(skill => skill.path.replace(/^skills\//, "").replace(/\/SKILL\.md$/, "")));

  if (ledger.skill_count !== skills.length) {
    errors.push(`Execution ledger skill_count ${ledger.skill_count} does not match discovered skill count ${skills.length}`);
  }
  if (ledgerSkills.length !== skills.length) {
    errors.push(`Execution ledger has ${ledgerSkills.length} rows; expected ${skills.length}`);
  }

  const seenLedger = new Set();
  const sums = { executed: 0, passed: 0, failed: 0, blocked: 0 };
  for (const item of ledgerSkills) {
    if (!skillNames.has(item.skill)) errors.push(`Execution ledger contains unknown skill ${item.skill}`);
    if (seenLedger.has(item.skill)) errors.push(`Execution ledger contains duplicate skill ${item.skill}`);
    seenLedger.add(item.skill);
    for (const field of ["executed", "passed", "failed", "blocked"]) {
      if (!Number.isInteger(item[field]) || item[field] < 0) {
        errors.push(`Execution ledger ${item.skill}: invalid ${field} count`);
      } else {
        sums[field] += item[field];
      }
    }
    if (item.executed !== item.passed + item.failed + item.blocked) {
      errors.push(`Execution ledger ${item.skill}: executed does not equal PASS + FAIL + BLOCKED`);
    }
    if (item.challenge_specs !== 50) {
      errors.push(`Execution ledger ${item.skill}: expected 50 generated challenge specs`);
    }
    for (const field of ["challenge_linked_passed", "advanced_challenge_passed"]) {
      if (!Number.isInteger(item[field]) || item[field] < 0) {
        errors.push(`Execution ledger ${item.skill}: invalid ${field} count`);
      }
    }
    if (item.advanced_challenge_passed > item.challenge_linked_passed) {
      errors.push(`Execution ledger ${item.skill}: advanced challenge PASS cannot exceed challenge-linked PASS`);
    }
    const expectedStatus = item.challenge_linked_passed >= 35 && item.advanced_challenge_passed >= 5 && item.failed === 0 && item.blocked === 0 ? "MASTERED" :
      item.blocked > 0 && item.passed === 0 ? "BLOCKED" : "IN_PROGRESS";
    if (item.status !== expectedStatus) {
      errors.push(`Execution ledger ${item.skill}: status ${item.status} should be ${expectedStatus}`);
    }
  }
  for (const name of skillNames) {
    if (!seenLedger.has(name)) errors.push(`Execution ledger is missing skill ${name}`);
  }
  const aggregateFields = [
    ["real_executions_evidenced", sums.executed],
    ["total_passed", sums.passed],
    ["total_failed", sums.failed],
    ["total_blocked", sums.blocked],
    ["challenge_linked_agent_passes", ledgerSkills.reduce((n, item) => n + (Number.isInteger(item.challenge_linked_passed) ? item.challenge_linked_passed : 0), 0)],
    ["advanced_challenge_passes", ledgerSkills.reduce((n, item) => n + (Number.isInteger(item.advanced_challenge_passed) ? item.advanced_challenge_passed : 0), 0)],
  ];
  for (const [field, total] of aggregateFields) {
    if (ledger[field] !== total) errors.push(`Execution ledger aggregate ${field}=${ledger[field]} does not match per-skill sum ${total}`);
  }

  const registerRows = [...register.matchAll(/^\| `([^`]+)` \| (\d+) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \| ([A-Z_]+) \|$/gm)];
  if (registerRows.length !== ledgerSkills.length) {
    errors.push(`Markdown execution register has ${registerRows.length} skill rows; expected ${ledgerSkills.length}`);
  }
  const registerBySkill = new Map(registerRows.map(match => [match[1], {
    specs: Number(match[2]), executed: Number(match[3]), passed: Number(match[4]),
    failed: Number(match[5]), blocked: Number(match[6]), challenge_linked_passed: Number(match[7]),
    advanced_challenge_passed: Number(match[8]), status: match[9],
  }]));
  for (const item of ledgerSkills) {
    const row = registerBySkill.get(item.skill);
    if (!row) {
      errors.push(`Markdown execution register is missing ${item.skill}`);
      continue;
    }
    for (const [field, ledgerField] of [["specs", "challenge_specs"], ["executed", "executed"], ["passed", "passed"], ["failed", "failed"], ["blocked", "blocked"], ["challenge_linked_passed", "challenge_linked_passed"], ["advanced_challenge_passed", "advanced_challenge_passed"], ["status", "status"]]) {
      if (row[field] !== item[ledgerField]) errors.push(`Markdown register ${item.skill}: ${field} does not match JSON ledger`);
    }
  }
} catch (error) {
  errors.push(`Could not validate execution ledger/register: ${error.message}`);
}

if (errors.length) {
  console.error("Skill library validation failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log(`Validated ${skills.length} skills; names, required sections, step numbering, placeholders, and index links passed.`);
}

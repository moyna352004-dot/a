import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";

const root = process.cwd();
const skillRoot = join(root, "skills");
const outDir = join(root, "qa", "generated");
const CASES_PER_SKILL = 50;
const skills = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.isFile() && entry.name === "SKILL.md") {
      const content = await readFile(path, "utf8");
      const frontmatter = content.split("---")[1] ?? "";
      const lines = frontmatter.split(/\r?\n/);
      const name = lines.find(line => line.startsWith("name:"))?.slice(5).trim();
      const description = lines.find(line => line.startsWith("description:"))?.slice(12).trim() ?? "";
      if (!name || !/^[a-z0-9-]+$/.test(name)) throw new Error("Missing valid skill name: " + relative(root, path));
      skills.push({ name, description, path: relative(root, path).replaceAll("\\", "/") });
    }
  }
}

const contexts = [
  "a personal learning project",
  "a small business with a limited budget",
  "a creator publishing to multiple platforms",
  "a production application with real users",
  "a school or community organization",
  "a multilingual Bangladesh-based audience",
  "a mobile-first workflow on modest hardware",
  "an inherited project with incomplete documentation",
  "a time-sensitive launch with a fixed deadline",
  "a recovery task after a failed previous attempt"
];
const taskTypes = [
  "Create a complete deliverable from a short brief.",
  "Audit an existing deliverable and produce a prioritized correction plan.",
  "Diagnose a reproducible failure and verify the proposed root cause.",
  "Compare at least two approaches and recommend one with explicit trade-offs.",
  "Turn an ambiguous request into acceptance criteria, then produce the artifact."
];
const constraints = [
  "Keep dependencies minimal and free-first; disclose any unavoidable cost.",
  "Include accessibility, privacy, and security considerations where relevant.",
  "Preserve existing behavior and avoid destructive changes.",
  "Include edge cases, failure states, and a rollback or recovery path.",
  "Make the result maintainable and explain how another person can verify it."
];
const acceptance = [
  "Inputs, assumptions, and scope are explicit.",
  "The output follows this skill's documented output contract.",
  "The requested artifact or a concrete reproducible plan is provided.",
  "Risks, edge cases, and limitations are disclosed.",
  "Verification steps are measurable; no unperformed test is claimed."
];

await walk(skillRoot);
skills.sort((a, b) => a.name.localeCompare(b.name));
if (skills.length !== 67) throw new Error("Expected 67 skills, found " + skills.length);
if (new Set(skills.map(skill => skill.name)).size !== skills.length) throw new Error("Duplicate skill names found");

const cases = [];
for (const skill of skills) {
  for (let i = 0; i < CASES_PER_SKILL; i++) {
    const level = i < 15 ? "foundation" : i < 35 ? "applied" : "advanced";
    const context = contexts[i % contexts.length];
    const taskType = taskTypes[Math.floor(i / contexts.length)];
    const constraint = constraints[(i * 3 + Math.floor(i / 5)) % constraints.length];
    cases.push({
      id: skill.name + "-" + String(i + 1).padStart(2, "0"),
      skill: skill.name,
      skill_path: skill.path.replace(/^skills\//, "").replace(/\/SKILL\.md$/, ""),
      skill_file_path: skill.path,
      description: skill.description,
      attempt: i + 1,
      level,
      context,
      skill_focus: skill.description,
      task: "Apply this capability: " + skill.description + " For the " + skill.name + " skill, in the context of " + context + ": " + taskType + " " + constraint + " Use a concrete input/example relevant to the capability, produce the requested artifact, and define measurable acceptance checks. This is challenge " + (i + 1) + " of " + CASES_PER_SKILL + ".",
      acceptance_criteria: acceptance,
      execution_status: "NOT_RUN",
      evidence: null
    });
  }
}

await mkdir(outDir, { recursive: true });
const uniqueTaskCount = new Set(cases.map(item => item.task)).size;
if (uniqueTaskCount !== cases.length) throw new Error("Challenge tasks are not unique");
const levelCounts = Object.fromEntries(["foundation", "applied", "advanced"].map(level => [level, cases.filter(item => item.level === level).length]));
const manifest = {
  title: "Super Brain Skill Benchmark Challenge Pack",
  generated_at: new Date().toISOString(),
  skill_count: skills.length,
  cases_per_skill: CASES_PER_SKILL,
  total_cases: cases.length,
  unique_task_count: uniqueTaskCount,
  level_counts: levelCounts,
  important_note: "These are distinct challenge specifications, not completed practice runs. Every case begins NOT_RUN and needs execution evidence before it can pass.",
  skills: skills.map(skill => ({ name: skill.name, skill_path: skill.path.startsWith("skills/") ? skill.path.slice(7).replace("/SKILL.md", "") : skill.path, skill_file_path: skill.path, case_count: CASES_PER_SKILL })),
  cases
};
await writeFile(join(outDir, "skill-challenges.json"), JSON.stringify(manifest, null, 2) + "\n");
await writeFile(join(outDir, "README.md"), [
  "# Generated Skill Challenge Pack",
  "",
  "- Skills: " + skills.length,
  "- Distinct challenge specifications per skill: " + CASES_PER_SKILL,
  "- Total challenge specifications: " + cases.length,
  "- Unique task prompts: " + uniqueTaskCount,
  "- Levels: foundation " + levelCounts.foundation + ", applied " + levelCounts.applied + ", advanced " + levelCounts.advanced,
  "- Every prompt includes the skill capability description to improve domain relevance.",
  "- Initial execution status: NOT_RUN for every case.",
  "",
  "These are test specifications, not evidence of practice or mastery. Record agent/model, date, input, output artifact, checks, and evidence for every execution.",
  ""
].join("\n"));
console.log("Generated " + cases.length + " distinct challenge specifications across " + skills.length + " skills. All execution statuses remain NOT_RUN.");

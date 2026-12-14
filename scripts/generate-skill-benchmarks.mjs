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
      const fm = content.match(/^---\\n([\\s\\S]*?)\\n---\\n/);
      const name = fm?.[1].match(/^name:\\s*([a-z0-9-]+)$/m)?.[1];
      const description = fm?.[1].match(/^description:\\s*(.+)$/m)?.[1] ?? "";
      if (!name) throw new Error(`Missing valid skill name: ${relative(root, path)}`);
      skills.push({ name, description, path: relative(root, path).replaceAll("\\\\", "/") });
    }
  }
}

const variations = [
  "Create a concise beginner task and define the expected deliverable.",
  "Handle a realistic intermediate task with explicit constraints and edge cases.",
  "Handle an advanced task with competing requirements; explain trade-offs.",
  "Review a flawed sample brief, identify missing information, and state safe assumptions.",
  "Produce a production-oriented result with accessibility, security, and maintainability checks.",
  "Adapt the workflow for a mobile-first, low-resource environment.",
  "Adapt the workflow for a multilingual audience and preserve meaning.",
  "Create a reusable template and explain when not to use it.",
  "Diagnose a failure report; isolate root cause before proposing a fix.",
  "Compare two viable approaches using evidence and a decision matrix."
];

const acceptance = [
  "Inputs and assumptions are explicit.",
  "The output follows the skill's stated output contract.",
  "Important risks, edge cases, and limitations are disclosed.",
  "A concrete quality check is included; no unperformed test is claimed.",
  "The result is actionable and avoids unnecessary paid dependencies."
];

await walk(skillRoot);
skills.sort((a, b) => a.name.localeCompare(b.name));
if (skills.length !== 67) throw new Error(`Expected 67 skills, found ${skills.length}`);
if (new Set(skills.map(s => s.name)).size !== skills.length) throw new Error("Duplicate skill names found");

const cases = [];
for (const skill of skills) {
  for (let i = 0; i < CASES_PER_SKILL; i++) {
    const level = i < 15 ? "foundation" : i < 35 ? "applied" : "advanced";
    const variant = variations[i % variations.length];
    cases.push({
      id: `${skill.name}-${String(i + 1).padStart(2, "0")}`,
      skill: skill.name,
      skill_path: skill.path,
      description: skill.description,
      attempt: i + 1,
      level,
      task: `For the "${skill.name}" skill: ${variant} Scenario ${i + 1}/${CASES_PER_SKILL}. Build a distinct task relevant to this skill, not a repeated answer. Include a concrete input/example, requested artifact, and measurable acceptance criteria. Rotate the scenario context: personal project, small business, education, creator workflow, production system, failure recovery, and constrained-budget delivery.`,
      acceptance_criteria: acceptance,
      execution_status: "NOT_RUN",
      evidence: null
    });
  }
}

await mkdir(outDir, { recursive: true });
const manifest = {
  title: "Super Brain Skill Benchmark Challenge Pack",
  generated_at: new Date().toISOString(),
  skill_count: skills.length,
  cases_per_skill: CASES_PER_SKILL,
  total_cases: cases.length,
  important_note: "These are generated distinct challenge specifications, not completed practice runs. A case becomes PASS only after a compatible agent actually executes it and evidence is reviewed.",
  skills: skills.map(s => ({ name: s.name, path: s.path, case_count: CASES_PER_SKILL })),
  cases
};
await writeFile(join(outDir, "skill-challenges.json"), JSON.stringify(manifest, null, 2) + "\\n");
await writeFile(join(outDir, "README.md"), [
  "# Generated Skill Challenge Pack",
  "",
  `- Skills: ${skills.length}`,
  `- Distinct challenge specifications per skill: ${CASES_PER_SKILL}`,
  `- Total challenge specifications: ${cases.length}`,
  "- Initial execution status: NOT_RUN for every case.",
  "",
  "Do not convert generated scenarios into PASS/mastery without execution evidence. Record agent/model, date, input, output artifact, checks, and evidence for each run.",
  ""
].join("\\n"));
console.log(`Generated ${cases.length} distinct challenge specifications across ${skills.length} skills. All execution statuses remain NOT_RUN.`);

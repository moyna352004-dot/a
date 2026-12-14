import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const errors = [];
const skills = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.isFile() && entry.name === "SKILL.md") {
      const content = await readFile(path, "utf8");
      skills.push({ path: path.replace(root + "/", "").replaceAll("\\", "/"), content });
    }
  }
}

await walk(join(root, "skills"));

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
  for (const heading of ["## Inputs", "## Workflow", "## Output contract", "## Quality"]) {
    if (!skill.content.includes(heading)) errors.push(`${skill.path}: missing section "${heading}"`);
  }
}

if (skills.length !== 66) errors.push(`Expected 66 SKILL.md files (60 specialist + 6 shared), found ${skills.length}`);

if (errors.length) {
  console.error("Skill library validation failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log(`Validated ${skills.length} skills; names are unique and required sections exist.`);
}

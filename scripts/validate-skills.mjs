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

if (errors.length) {
  console.error("Skill library validation failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log(`Validated ${skills.length} skills; names, required sections, step numbering, placeholders, and index links passed.`);
}

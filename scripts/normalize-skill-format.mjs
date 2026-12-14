import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = join(process.cwd(), "skills");
const changed = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(path);
      continue;
    }
    if (!entry.isFile() || entry.name !== "SKILL.md") continue;

    const before = await readFile(path, "utf8");
    let after = before.replace(/\.\.(?=\s*(?:\n|$))/g, ".");

    const start = after.indexOf("## Workflow");
    if (start !== -1) {
      const next = after.indexOf("\n## ", start + 4);
      const end = next === -1 ? after.length : next;
      let section = after.slice(start, end);

      // Older generated files duplicated or interleaved list counters.
      section = section.replace(/^\s*\d+\.\s*\d+\.\s*$/gm, "");
      section = section.replace(/(^|\s)(\d+)\.\s*\d+\.\s*/g, "$1$2. ");

      let step = 0;
      section = section.replace(/(^|\s)\d+\.\s+/g, (_match, prefix) => {
        step += 1;
        return `${prefix}${step}. `;
      });
      after = after.slice(0, start) + section + after.slice(end);
    }

    if (after !== before) {
      await writeFile(path, after, "utf8");
      changed.push(path);
    }
  }
}

await walk(root);
console.log(`Normalized workflow formatting in ${changed.length} skill files.`);
for (const path of changed) console.log(path);

import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = join(process.cwd(), "skills");
const changed = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(path);
    } else if (entry.isFile() && entry.name === "SKILL.md") {
      const before = await readFile(path, "utf8");
      const after = before
        .replace(/(^|\s)(\d+)\.\s*\2\.\s*/g, "$1$2. ")
        .replace(/\.\.(?=\s*(?:\n|$))/g, ".");
      if (after !== before) {
        await writeFile(path, after, "utf8");
        changed.push(path);
      }
    }
  }
}

await walk(root);
console.log(`Normalized workflow formatting in ${changed.length} skill files.`);
for (const path of changed) console.log(path);

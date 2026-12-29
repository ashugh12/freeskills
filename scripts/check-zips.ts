/** Opens each skill download in out/ again: a folder with the right name, and every file as it is in skills/. */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { strFromU8, unzipSync } from "fflate";

const names = readdirSync("skills");
for (const name of names) {
  const inside = unzipSync(new Uint8Array(readFileSync(`out/skills/${name}.zip`))), want = readdirSync(join("skills", name), { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\\/g, "/"));
  if (Object.keys(inside).length !== want.length) throw new Error(`${name}.zip has the wrong number of files`);
  for (const f of want) if (!inside[`${name}/${f}`] || strFromU8(inside[`${name}/${f}`]) !== readFileSync(join("skills", name, f), "utf8")) throw new Error(`${name}.zip: ${f} is missing or different`);
}
console.log(`${names.length} skill downloads open and are complete`);

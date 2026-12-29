/** After the site is built: each own skill as a ZIP that the Claude app can take. One folder inside, with the name of the skill. */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strFromU8, unzipSync, zipSync } from "fflate";

mkdirSync("out/skills", { recursive: true });
let most = 0;
const names = readdirSync("skills");
for (const name of names) {
  const inside = Object.fromEntries(readdirSync(join("skills", name), { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".md")).sort().map((f) => [`${name}/${f.replace(/\\/g, "/")}`, new Uint8Array(readFileSync(join("skills", name, f)))]));
  // The date is fixed, so the same skill always gives the same file.
  const zip = zipSync(inside, { level: 9, mtime: new Date(2026, 0, 1) }), back = unzipSync(zip)[`${name}/SKILL.md`];
  if (!back || !strFromU8(back).startsWith(`---\nname: ${name}\n`)) throw new Error(`${name}.zip has no good SKILL.md`);
  writeFileSync(`out/skills/${name}.zip`, zip); most = Math.max(most, zip.length);
}
console.log(`${names.length} skills to download, ${Math.round(most / 1024)} KB at most`);

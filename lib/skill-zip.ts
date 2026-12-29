import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { zipSync } from "fflate";

/** One skill from skills/ as a ZIP: one folder inside, with the name of the skill. The date is fixed, so the same skill always gives the same file. */
export function skillZip(name: string) {
  const dir = join(process.cwd(), "skills", name), files = readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".md")).sort();
  return new Uint8Array(zipSync(Object.fromEntries(files.map((f) => [`${name}/${f.replace(/\\/g, "/")}`, new Uint8Array(readFileSync(join(dir, f)))])), { level: 9, mtime: new Date(2026, 0, 1) }));
}

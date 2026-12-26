/** The site has one frame for every page, and it says English. This tells browsers and search engines which finished pages are in another language. */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { langs } from "../lib/lang";

for (const { id } of langs) {
  if (id === "en") continue;
  const files = [`out/${id}.html`, ...readdirSync(`out/${id}`, { recursive: true, encoding: "utf8" }).map((f) => `out/${id}/${f}`)].filter((f) => f.endsWith(".html"));
  let done = 0;
  for (const f of files) { let page; try { page = readFileSync(f, "utf8"); } catch { continue; } if (!page.includes('<html lang="en"')) throw new Error(`${f}: no language to change`); writeFileSync(f, page.replace('<html lang="en"', `<html lang="${id}"`)); done++; }
  console.log(`${done} pages marked as ${id}`);
}

import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Lang } from "@/lib/lang";
import { translate } from "@/lib/translate";

/** level 0: need to know. 1: technical. 2: for building. `ask`: often asked in interviews. */
export type Word = { w: string; m: string; level: 0 | 1 | 2; group: string; ask: boolean };
/** Reads content/words/<slug>.txt while the site is built, and sorts it from A to Z. */
export function wordsOf(slug: string, lang: Lang = "en"): Word[] {
  const own = new Map<string, string>();
  if (lang !== "en") for (const line of readFileSync(join(process.cwd(), `content/words/${lang}`, `${slug}.txt`), "utf8").split("\n")) { const at = line.indexOf(": "); if (at > 0) own.set(line.slice(0, at), line.slice(at + 2)); }
  let level: Word["level"] = 0, group = "";
  const out: Word[] = [];
  for (const line of readFileSync(join(process.cwd(), "content/words", `${slug}.txt`), "utf8").split("\n")) {
    if (line.startsWith("# ")) { const [l, g] = line.slice(2).split(" | "); level = (["need", "tech", "build"].indexOf(l)) as Word["level"]; group = translate(lang, g); continue; }
    const at = line.indexOf(": "); if (at < 0) continue;
    const ask = line[0] === "*"; const w = line.slice(ask ? 1 : 0, at); out.push({ w, m: own.get(w) ?? line.slice(at + 2), level, group, ask });
  }
  return out.sort((a, b) => a.w.localeCompare(b.w, "en", { sensitivity: "base" }));
}

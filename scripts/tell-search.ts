/** After a publish, tells Bing and the other search engines of IndexNow which pages are new, changed or gone. Google does not take part: it reads the sitemap.
 *  npx tsx scripts/tell-search.ts out last/out https://thefreeskills.com [--dry]. A problem here never stops a publish. */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [now, before, origin, dry] = process.argv.slice(2), host = new URL(origin).host;
const key = readdirSync(now).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
/** The words between the tags, without programs and styles. It is only compared with the version before, never shown. */
function words(html: string) {
  let out = "", at = 0, skip = "";
  while (at < html.length) {
    const open = html.indexOf("<", at); if (open < 0) { if (!skip) out += html.slice(at); break; }
    if (!skip) out += html.slice(at, open) + " ";
    const close = html.indexOf(">", open); if (close < 0) break;
    const tag = html.slice(open + 1, close).toLowerCase().split(/[\s/]/).filter(Boolean)[0] ?? "", end = html[open + 1] === "/";
    if (skip) { if (end && tag === skip) skip = ""; } else if (!end && (tag === "script" || tag === "style")) skip = tag;
    at = close + 1;
  }
  return out.split(/\s+/).join(" ");
}
/** What a reader sees. The names of the program files change with every build, so they do not count. */
const text = (html: string) => { const a = html.indexOf("<main"), b = html.lastIndexOf("</main>"); return [/<title>[^<]*/.exec(html)?.[0], /<meta name="description" content="[^"]*/.exec(html)?.[0], words(a >= 0 && b > a ? html.slice(a, b) : html)].join("|"); };
const pages = (root: string) => new Map(existsSync(root) ? readdirSync(root, { recursive: true, encoding: "utf8" }).map((f) => f.replace(/\\/g, "/")).filter((f) => /(^|\/)index\.html$/.test(f) && !/^(404|_not-found)\//.test(f)).map((f) => [`/${f.slice(0, -10)}`, join(root, f)]) : []);

async function main() {
  if (!key) throw new Error("the file with the key is missing");
  // Only after a yes does the next publish send less. The note lies beside the site that is kept for next time.
  const told = "told-search.txt", a = pages(now), b = existsSync(join(before, "..", told)) ? pages(before) : new Map<string, string>();
  const list = [...[...a].filter(([p, f]) => !b.has(p) || text(readFileSync(f, "utf8")) !== text(readFileSync(b.get(p)!, "utf8"))).map(([p]) => p), ...[...b.keys()].filter((p) => !a.has(p))].map((p) => origin + p);
  if (dry) return console.log(`${list.length} of ${a.size} pages to tell search engines about`, list.slice(0, 5));
  const note = () => { if (existsSync("keep")) writeFileSync(join("keep", told), new Date().toISOString()); };
  if (!list.length) { note(); return console.log("IndexNow: no page changed"); }
  // A new key has to be read by them first, and that can take a few minutes.
  for (let turn = 1; turn <= 4; turn++) {
    const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body: JSON.stringify({ host, key, keyLocation: `${origin}/${key}.txt`, urlList: list.slice(0, 10000) }), signal: AbortSignal.timeout(20000) });
    console.log(`IndexNow: ${r.status} for ${list.length} pages`, r.ok ? "" : (await r.text()).slice(0, 300));
    if (r.ok) return note();
    if (turn < 4) await new Promise((f) => setTimeout(f, 45000));
  }
}
main().catch((e) => console.log("IndexNow was not told:", String(e)));

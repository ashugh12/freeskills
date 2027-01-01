/** After a publish, tells Bing and the other search engines of IndexNow which pages are new, changed or gone. Google does not take part: it reads the sitemap.
 *  npx tsx scripts/tell-search.ts out last/out https://thefreeskills.com [--dry]. A problem here never stops a publish. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const [now, before, origin, dry] = process.argv.slice(2), host = new URL(origin).host;
const key = readdirSync(now).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
/** What a reader sees. The names of the script files change with every build, so they do not count. */
const text = (html: string) => { const m = /<main[\s\S]*<\/main>/.exec(html)?.[0] ?? html; return [/<title>[^<]*/.exec(html)?.[0], /<meta name="description" content="[^"]*/.exec(html)?.[0], m.replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ")].join("|"); };
const pages = (root: string) => new Map(existsSync(root) ? readdirSync(root, { recursive: true, encoding: "utf8" }).map((f) => f.replace(/\\/g, "/")).filter((f) => /(^|\/)index\.html$/.test(f) && !/^(404|_not-found)\//.test(f)).map((f) => [`/${f.slice(0, -10)}`, join(root, f)]) : []);

async function main() {
  if (!key) throw new Error("the file with the key is missing");
  // The first time, nobody has heard of any page yet.
  const a = pages(now), b = existsSync(join(before, `${key}.txt`)) ? pages(before) : new Map<string, string>();
  const list = [...[...a].filter(([p, f]) => !b.has(p) || text(readFileSync(f, "utf8")) !== text(readFileSync(b.get(p)!, "utf8"))).map(([p]) => p), ...[...b.keys()].filter((p) => !a.has(p))].map((p) => origin + p);
  if (dry || !list.length) return console.log(`${list.length} of ${a.size} pages to tell search engines about`, list.slice(0, 5));
  const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body: JSON.stringify({ host, key, keyLocation: `${origin}/${key}.txt`, urlList: list.slice(0, 10000) }), signal: AbortSignal.timeout(20000) });
  console.log(`IndexNow: ${r.status} for ${list.length} pages`, r.ok ? "" : (await r.text()).slice(0, 300));
}
main().catch((e) => console.log("IndexNow was not told:", String(e)));

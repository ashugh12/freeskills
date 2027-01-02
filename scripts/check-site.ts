/** Two questions. `check-site.ts`: does every link inside the built site lead to a page that was built?
 *  `check-site.ts live <address>`: does every page in the sitemap really open on the published site? */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const [mode, address] = process.argv.slice(2), root = "out", base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const files = (dir: string): string[] => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : [p]; });
const wrong = new Map<string, string>();

async function main() {
  const paths = [...readFileSync(join(root, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.slice(base.length));
  if (mode === "live") {
    const ask = async (p: string) => { for (let i = 0; ; i++) { const r = await fetch(address.replace(/\/$/, "") + p + `?check=${Date.now()}`, { redirect: "follow" }).catch(() => null); if (r?.ok) return; if (i === 4) { wrong.set(p, String(r?.status ?? "no answer")); return; } await new Promise((go) => setTimeout(go, 15000)); } };
    for (let i = 0; i < paths.length; i += 12) await Promise.all(paths.slice(i, i + 12).map(ask));
  } else {
    const there = (p: string) => { const f = join(root, decodeURIComponent(p)); return existsSync(p.endsWith("/") ? join(f, "index.html") : f); };
    for (const p of paths) if (!there(p)) wrong.set(p, "in the sitemap, but not built");
    for (const f of files(root).filter((x) => x.endsWith(".html") && !x.endsWith("/film.html"))) { const card = /property="og:image" content="[^"]*?(\/share\/[^"]+)"/.exec(readFileSync(f, "utf8"))?.[1]; if (!card || !existsSync(join(root, card))) wrong.set(f, "has no picture for sharing"); }
    for (const m of readFileSync(join(root, "index.html"), "utf8").matchAll(/<link rel="(?:icon|apple-touch-icon)" href="([^"]+)"/g)) if (!there(m[1].slice(base.length)) || m[1].includes("?")) wrong.set(m[1], "the icon is not there, or its address changes");
    // A step opens by its name after the #. If something on the page has the same id, the browser jumps there.
    for (const f of files(root).filter((x) => x.endsWith("index.html"))) { const h = readFileSync(f, "utf8"); for (const m of h.matchAll(/class="focus" data-key="([\w-]+)"/g)) if (h.includes(` id="${m[1]}"`)) wrong.set(`${f}#${m[1]}`, "something on the page has the same id as this step"); }
    if (!there("/favicon.ico")) wrong.set("/favicon.ico", "is missing");
    const seen = new Map<string, string>();
    for (const p of paths) {
      const f = join(root, decodeURIComponent(p), "index.html"); if (!existsSync(f)) continue;
      const h = readFileSync(f, "utf8"), title = /<title>([^<]*)/.exec(h)?.[1] ?? "", twin = seen.get(title), own = /rel="canonical" href="([^"]+)"/.exec(h)?.[1];
      if (!title || twin) wrong.set(p, twin ? `has the same title as ${twin}` : "has no title"); seen.set(title, p);
      if (!/name="description" content="[^"]/.test(h)) wrong.set(p, "has no description");
      if (!own || new URL(own).pathname.slice(base.length) !== p) wrong.set(p, "does not name its own address as the main one");
    }
    for (const f of files(root).filter((x) => x.endsWith(".html"))) for (const m of readFileSync(f, "utf8").matchAll(/<a\b[^>]*\bhref="(?:https:\/\/thefreeskills\.com(?=\/))?(\/[^"#?]*)/g)) { const p = m[1].slice(base.length) || "/"; if (!m[1].startsWith("//") && !there(p)) wrong.set(p, `linked from ${f}`); }
  }
  if (wrong.size) { console.error([...wrong].map(([p, why]) => `${p}: ${why}`).join("\n")); process.exit(1); }
  console.log(`${paths.length} pages, ${mode === "live" ? "all open on the live site" : "and every link inside the site has its page"}`);
}
main();

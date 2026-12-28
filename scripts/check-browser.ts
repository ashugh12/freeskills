/** Opens the built site in a real browser, on a laptop and a phone. A page fails if a script breaks, a file is missing, the heading is gone or it slides sideways. */
import { createServer } from "node:http";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import type { AddressInfo } from "node:net";
import { chromium } from "playwright";

const types: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".wasm": "application/wasm", ".md": "text/markdown", ".txt": "text/plain" };
const some = (dir: string, n: number) => readdirSync(join("out", dir)).filter((x) => statSync(join("out", dir, x)).isDirectory()).slice(0, n).map((x) => `/${dir}/${x}/`);
const pages = [...new Set(["/", "/learn/", "/tech/", "/connect/", "/jobs/", "/jobs/full-time/", "/jobs/internships/", "/earn/", "/about/", "/repos/", "/platforms/", "/fields/humanities/", "/fields/humanities/psychology/", "/tech/backend/words/", "/hi/tech/frontend/", "/ja/", ...some("tech", 99), ...some("roles", 2), ...some("repos", 2)])];
const bad: string[] = [];

async function main() {
  const server = createServer((q, r) => {
    const p = decodeURIComponent((q.url ?? "/").split("?")[0]), f = join("out", p.endsWith("/") ? `${p}index.html` : p);
    if (!existsSync(f) || statSync(f).isDirectory()) { r.statusCode = 404; r.end(); return; }
    r.setHeader("content-type", types[extname(f)] ?? "application/octet-stream"); r.end(readFileSync(f));
  });
  await new Promise<void>((go) => server.listen(0, "127.0.0.1", go));
  const at = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  for (const [name, width, height] of [["laptop", 1280, 860], ["phone", 390, 844]] as const) {
    const context = await browser.newContext({ viewport: { width, height }, locale: "en-GB" });
    // Only our own files. The check must not depend on, or count as a visit to, anybody else.
    await context.route((u) => u.origin !== at, (r) => r.abort());
    for (const path of pages) {
      const page = await context.newPage(), say = (why: string) => bad.push(`${name} ${path}: ${why}`);
      page.on("pageerror", (e) => say(`script error, ${e.message.slice(0, 200)}`));
      page.on("response", (r) => { if (r.url().startsWith(at) && r.status() >= 400) say(`${r.status()} for ${r.url().slice(at.length)}`); });
      try {
        await page.goto(at + path, { waitUntil: "load", timeout: 45_000 });
        await page.waitForTimeout(500);
        const seen = await page.evaluate(() => ({ h1: document.querySelectorAll("h1").length, wide: document.documentElement.scrollWidth - innerWidth }));
        if (seen.h1 !== 1) say(`${seen.h1} main headings`);
        if (seen.wide > 1) say(`${seen.wide} pixels wider than the screen`);
      } catch (e) { say(e instanceof Error ? e.message.slice(0, 200) : String(e)); }
      await page.close();
    }
    await context.close();
  }
  await browser.close(); server.close();
  if (bad.length) { console.error([...new Set(bad)].join("\n")); process.exit(1); }
  console.log(`${pages.length} pages work in a browser, on a laptop and a phone`);
}
main().catch((e) => { console.error(e); process.exit(1); });

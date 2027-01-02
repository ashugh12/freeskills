/** Opens the built site in a real browser, on a laptop and two phones. A page fails if a script breaks, a file is missing, the heading is gone or it slides sideways. */
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";
import { serveOut } from "./serve-out";

const some = (dir: string, n: number) => readdirSync(join("out", dir)).filter((x) => statSync(join("out", dir, x)).isDirectory()).slice(0, n).map((x) => `/${dir}/${x}/`);
// Languages are off. When they are back, add: "/hi/tech/frontend/", "/ja/", "/fr/learn/", "/de/tech/"
const pages = [...new Set(["/", "/tech/robotics/", "/tech/mechanical/", "/tech/ai/", "/learn/", "/evaluation-methods/", "/ux/laws/", "/colours/", "/prompts/posts/", "/connect/", "/ai-skills/", "/prompts/production/", "/prompts/talking-reel/", "/prompts/arc-captions/", "/basics/", "/basics/dsa/", "/basics/linux/", "/basics/sql/", "/picks/ai-system-design/", "/picks/ai-system-design/sd-numbers/", "/tech/robotics/", "/tech/robotics/rb-success/", "/jobs/in/united-states/", "/explore/", "/explore/money/", "/build/", "/read-a-repo/", "/build/first-ai-helper/", "/build/internship-portfolio/", "/build/first-customer/", "/video/", "/ux/", "/ux/text-field/", "/ux/hero/", "/ux/price-card/", "/motion/", "/motion/words-rise/", "/motion/hills-that-drift/", "/prompts/", "/prompts/app/", "/prompts/app/week-screen/", "/prompts/app/flow-chart/", "/prompts/video/", "/prompts/website/", "/prompts/ready/", "/prompts/build/", "/prompts/dolly-zoom/", "/prompts/opening-board/", "/prompts/tips-reel/", "/prompts/split-flap/", "/prompts/build/frontend/", "/prompts/build/video/", "/project/", "/foundations/", "/roles/everyday-ai/", "/fields/law/", "/tech/", "/connect/", "/picks/ai-training/", "/ai-skills/", "/ai-skills/seo/", "/ai-skills/cv/", "/ai-skills/for/job-seeker/", "/ai-skills/for/teacher/", "/ai-skills/code/", "/jobs/", "/jobs/full-time/", "/jobs/internships/", "/earn/", "/about/", "/repos/", "/github/", "/github/react/", "/platforms/", "/fields/humanities/", "/fields/humanities/psychology/", "/tech/backend/words/", "/picks/forward-deployed-engineer/words/", ...some("picks", 9), ...some("tech", 99), ...some("roles", 2), ...some("repos", 2)])];
const bad: string[] = [];

async function main() {
  const { server, at } = await serveOut();
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  for (const [name, width, height] of [["laptop", 1280, 860], ["phone", 390, 844], ["small phone", 320, 568]] as const) {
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
        const seen = await page.evaluate((x) => ({ h1: document.querySelectorAll("h1").length, wide: document.documentElement.scrollWidth - x }), width);
        if (seen.h1 !== 1) say(`${seen.h1} main headings`);
        const cut = await page.evaluate(() => { const h = document.querySelector("h1"); if (!h) return ""; const word = (h.textContent ?? "").split(/\s+/).sort((a, b) => b.length - a.length)[0], s = document.createElement("span"); s.textContent = word; s.style.cssText = "position:absolute;white-space:nowrap;visibility:hidden"; h.append(s); const wide = s.getBoundingClientRect().width > h.getBoundingClientRect().width + 1; s.remove(); return wide ? word : ""; });
        if (cut) say(`the heading breaks inside the word ${cut}`);
        if (seen.wide > 1) say(`${seen.wide} pixels wider than the screen`);
      } catch (e) { say(e instanceof Error ? e.message.slice(0, 200) : String(e)); }
      await page.close();
    }
    await context.close();
  }
  await browser.close(); server.close();
  if (bad.length) { console.error([...new Set(bad)].join("\n")); process.exit(1); }
  console.log(`${pages.length} pages work in a browser, on a laptop, a phone and a small phone`);
}
main().catch((e) => { console.error(e); process.exit(1); });

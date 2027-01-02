/** Does in a real browser what a visitor does: finds a first step, a job and a repository. Uses only the built site, never the network. */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { chromium, type Page } from "playwright";
import { serveOut } from "./serve-out";

const bad: string[] = [];
const must = (ok: unknown, what: string, saw?: unknown) => { if (!ok) bad.push(saw === undefined ? what : `${what}. Saw: ${JSON.stringify(saw)}`); };

async function main() {
  const { server, at } = await serveOut();
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const open = async (width: number, height: number, path: string, more: Parameters<typeof browser.newContext>[0] = {}) => {
    const c = await browser.newContext({ viewport: { width, height }, locale: "en-GB", reducedMotion: "reduce", ...more }); await c.route((u) => u.origin !== at, (r) => r.abort());
    const p = await c.newPage(); p.on("pageerror", (e) => bad.push(`${path}: script error, ${e.message.slice(0, 160)}`)); await p.goto(at + path, { waitUntil: "load" }); await p.waitForTimeout(400); return p;
  };
  /** Compared with the real screen. A phone browser widens its own window when something hangs over the edge, so its width proves nothing. */
  const wide = (p: Page, w: number) => p.evaluate((x) => document.documentElement.scrollWidth - x, w);
  const inView = (p: Page, sel: string, h: number) => p.locator(sel).first().boundingBox().then((b) => !!b && b.y >= 0 && b.y + Math.min(b.height, 60) <= h);

  // 1. Home: three ways in, on the first screen, also without scripts.
  for (const [w, h] of [[320, 568], [390, 844]] as const) for (const js of [true, false]) {
    const p = await open(w, h, "/", { javaScriptEnabled: js });
    for (const href of w <= 560 ? ["/learn/"] : ["/learn/", "/build/", "/jobs/internships/"]) must(await inView(p, `main a[href$="${href}"]`, h), `Home ${w}x${h}${js ? "" : ", no scripts"}: ${href} is not on the first screen`);
    if (js) must((await wide(p, w)) <= 1, `Home ${w}: too wide`);
    await p.context().close();
  }

  {
    // On its side, the key of the film must not cover a link.
    const p = await open(667, 375, "/", { reducedMotion: "no-preference" }); await p.waitForTimeout(500);
    const key = await p.locator(".film-key").boundingBox(); for (const l of await p.locator("main .film-ways a, main .film-actions a").all()) { const b = await l.boundingBox(); must(b && key && (b.x + b.width <= key.x || key.x + key.width <= b.x || b.y + b.height <= key.y || key.y + key.height <= b.y), "Home on its side: the key covers a link"); must(b && b.y + b.height <= 375, "Home on its side: a link is below the screen", b); }
    await p.context().close();
  }

  {
    // The open menu lies above the picture on Home. The picture lets clicks through, so only the order of the layers shows it.
    const p = await open(1280, 800, "/"); await p.locator(".more-menu summary").first().click(); const [head, stage] = await p.evaluate(() => [".site-header", ".film-stage"].map((q) => Number(getComputedStyle(document.querySelector(q)!).zIndex))); must(head > stage, "Home: the picture covers the open menu"); await p.context().close();
    // On a phone, one clear thing fills the screen: its button is on the first screen, and nothing else asks for a tap next to it.
    for (const h of [620, 700, 844]) for (const [path, button] of [["/", ".film-actions .button"], ["/learn/", ".doors-two [data-main] .button"], ["/tech/backend/", ".path-go .button"], ["/picks/ai-training/", ".path-go .button"], ["/fields/humanities/psychology/", ".path-go .button"], ["/tech/backend/#words", ".focus:not([hidden]) .swipe-act .button"]] as const) { const m = await open(390, h, path); await m.waitForTimeout(350); must(await inView(m, button, h), `${path} at 390x${h}: the main button is not on the first screen`); must((await wide(m, 390)) <= 1, `${path} at 390x${h}: too wide`); await m.context().close(); }
  }

  // 2. Every step of a path fits a narrow screen.
  for (const path of ["/tech/frontend/", "/tech/backend/", "/tech/ai/", "/picks/ai-training/", "/fields/humanities/psychology/"]) { // Languages are off. When they are back, add: "/de/tech/frontend/"
    const p = await open(320, 568, path), steps = await p.locator(".course-list button").count(); must(steps >= 6, `${path}: no list of steps`);
    for (let i = 0; i < steps; i++) { await p.evaluate((n) => { location.hash = document.querySelectorAll<HTMLElement>(".focus[data-key]")[n].dataset.key!; }, i); await p.waitForTimeout(160); const over = await wide(p, 320); must(over <= 1, `${path}: step ${i + 1} is ${over} pixels too wide`); must((await p.locator(".focus:visible").count()) === 1 && !(await p.locator(".site-header").isVisible()) && !(await p.locator(".site-footer").isVisible()), `${path}: step ${i + 1} is not alone on the screen`); }
    await p.locator(".focus-bar li button").nth(2).click(); await p.waitForTimeout(300); must((await p.locator(".focus-bar nav > p").innerText()).includes(`3 of ${steps}`) && (await p.locator(".focus-bar nav > p strong").innerText()).length > 2, `${path}: the bar does not say which step this is`); const gap = await p.evaluate(() => document.querySelector(".focus-bar nav > p")!.getBoundingClientRect().top - document.querySelector(".focus-bar li i")!.getBoundingClientRect().bottom); must(gap >= 4, `${path}: the name of the step touches the bar`, gap);
    await p.getByRole("button", { name: "Close", exact: true }).first().click(); must(await p.locator("h1").isVisible() && await p.locator(".site-header").isVisible(), `${path}: closing a step does not lead back`);
    await p.context().close();
  }

  // 3. The reported case: tech, no code, a project, one hour a week.
  {
    const p = await open(390, 844, "/learn/"); await p.getByRole("button", { name: "Ask me" }).click();
    for (const answer of ["Build a project", "Tech and science", "No", "An hour a week"]) await p.locator(".ask-options button", { has: p.locator(`strong:text-is("${answer}")`) }).click();
    const go = p.locator(".plan-go a"); await go.waitFor(); must((await go.getAttribute("href"))?.endsWith("/build/first-ai-helper/"), "The plan does not start with the first AI helper", await go.getAttribute("href"));
    must(await inView(p, ".plan-go a", 844), "The first button of the plan is not on the first screen");
    await p.reload(); await go.waitFor(); must(await go.isVisible(), "The plan is gone after a refresh");
    await p.getByRole("button", { name: "Change answers" }).click(); await p.locator(".ask-options").waitFor(); await p.goBack(); await go.waitFor();
    await go.click(); await p.waitForURL("**/build/first-ai-helper/"); must((await p.locator("h1").innerText()).includes("AI helper"), "The project page has another title");
    await p.getByRole("button", { name: /Mark step as done/ }).first().click(); await p.goto(`${at}/`); await p.getByRole("link", { name: "Continue where you left off" }).waitFor({ timeout: 5000 }).catch(() => bad.push("Home does not offer to continue"));
    await p.context().close();
    const c = await open(390, 844, "/learn/#q1"); await c.locator(".ask-options button", { hasText: "Find my first customer" }).click(); await c.locator(".ask-options button", { hasText: "Three hours" }).click(); must((await c.locator(".plan-go a").getAttribute("href"))?.endsWith("/build/first-customer/"), "A first customer does not lead to its own path"); await c.context().close();
  }

  // 4. Jobs: the first one on the first screen, and a list that lives in the address.
  const data = JSON.parse(readFileSync("content/open-jobs.json", "utf8")).jobs.length > 0, page = data ? "/jobs/internships/" : "/jobs/";
  {
    const p = await open(360, 800, page), shown = () => p.locator(".pool-count b").innerText().then(Number), url = () => new URL(p.url()).search;
    must(await inView(p, ".jobs16 li", 800), `${page}: no job on the first screen of a phone`); const all = await shown(); must(all > 20, `${page}: too few jobs`, all);
    if (data) {
      await p.locator("#job-word").fill("bangalore"); await p.waitForTimeout(900); const city = await shown(); must(city > 0 && city < all, "The search for Bengaluru does nothing", city); must(url() === "?q=bangalore", "The search is not in the address", url());
      must((await p.locator(".jobs16 .job-needs").first().innerText()).match(/bengaluru|bangalore/i), "The first result is not in Bengaluru");
    }
    await p.locator(".job-filters summary").click(); await p.getByLabel("Field").selectOption("tech"); await p.waitForTimeout(500); must(url().includes("field=tech"), "A filter is not in the address", url()); const some = await shown(), link = p.url();
    await p.goBack(); await p.waitForTimeout(400); must(!url().includes("field"), "Back does not undo a filter", url()); await p.goForward(); await p.waitForTimeout(400); must((await shown()) === some, "Forward does not bring the filter back", await shown());
    await p.reload(); await p.waitForTimeout(900); must((await shown()) === some, "A refresh loses the filter", await shown());
    const q = await open(390, 844, link.slice(at.length)); await q.waitForTimeout(900); must(Number(await q.locator(".pool-count b").innerText()) === some, "A copied link shows another list");
    await q.locator("#job-word").fill("zzzz nothing"); await q.waitForTimeout(400); must(await q.locator(".job-none").isVisible(), "An impossible search shows no way out"); await q.locator(".job-none button").click(); await q.waitForTimeout(400); must(Number(await q.locator(".pool-count b").innerText()) === all && !new URL(q.url()).search, "Clear everything does not clear"); await q.context().close();
    await p.goto(`${at}${page}?field=nonsense&skill=x&where=mars&note=private`); await p.waitForTimeout(500); must((await shown()) === all, "An unknown filter hides jobs", await shown());
    must((await p.evaluate(() => getComputedStyle(document.querySelector(".site-footer")!).position)) !== "sticky", "The footer of the job page floats again"); await p.context().close();
    // The big list does not load: the first jobs stay useful.
    const c = await browser.newContext({ viewport: { width: 390, height: 844 } }); await c.route((u) => u.origin !== at || u.pathname.includes("/openings/"), (r) => r.abort()); const f = await c.newPage(); await f.goto(at + page); await f.locator("#job-word").fill("a"); await f.waitForTimeout(700); must(await f.locator(".job-trouble").isVisible(), "A failed list says nothing"); must((await f.locator(".jobs16 li").count()) > 0, "A failed list hides the first jobs"); await c.close();
  }

  // A colour theme changes every page, is there before the page is painted, and goes away with Undo.
  {
    const c = await browser.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(); await c.route((u) => u.origin !== at, (r) => r.abort()); const ink = () => p.evaluate(() => getComputedStyle(document.documentElement).backgroundColor + getComputedStyle(document.body).color);
    await p.goto(`${at}/colours/`); const before = await ink(); must((await p.locator(".th-list li").count()) === 16, "Colours: not all themes are there"); await p.getByRole("button", { name: /^Forest/ }).click(); const after = await ink(); must(after !== before, "Colours: a tap on a theme changes nothing");
    await p.goto(`${at}/learn/`, { waitUntil: "commit" }); await p.waitForFunction(() => !!document.querySelector("#main")); must((await ink()) === after, "Colours: the theme is not there on the next page");
    await p.goto(`${at}/colours/`); await p.getByRole("button", { name: /^Ocean/ }).click(); await p.getByRole("button", { name: "Undo" }).click(); must((await ink()) === before, "Colours: Undo does not bring back the lavender"); await p.goto(`${at}/learn/`); must((await ink()) === before, "Colours: after Undo the next page still has the theme"); await c.close();
  }

  // 5. Find a repo: results beside the search on a phone, one small file for a new topic, and a link to share.
  {
    const c = await browser.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(), got: string[] = []; await c.route((u) => u.origin !== at, (r) => r.abort()); p.on("request", (r) => got.push(new URL(r.url()).pathname));
    await p.goto(`${at}/github/`); must(await inView(p, ".magic-list li", 844), "Find a repo: no result on the first screen of a phone");
    const slow = process.env.CI ? 4500 : 2500; /* The test machines at GitHub draw 3D without a graphics card. */ await p.locator("#magic-word").fill("agents"); const t = Date.now(); await p.locator(".magic button.button").click(); await p.waitForURL("**/github/agents/", { timeout: 4000 }).catch(() => bad.push("Find a repo: Agents has no address of its own")); await p.locator(".magic-list li").nth(4).waitFor({ timeout: slow }).catch(() => {}); must((await p.locator(".magic-list li").count()) >= 5 && Date.now() - t < slow, "Find a repo: Agents waits for the telephone", Date.now() - t);
    must(got.includes("/dial/agents.json") && !got.includes("/dial.json"), "Find a repo loads the whole book"); await c.close();
    // A live search that GitHub stops in the middle keeps what it found.
    const hit = (n: number) => ({ full_name: `someone/origami-${n}`, description: "Fold origami with code", topics: ["origami"], license: null, stargazers_count: 900 - n }); let trees = 0;
    const d = await browser.newContext({ viewport: { width: 390, height: 844 } }); await d.route((u) => u.origin !== at, async (r) => { const u = new URL(r.request().url()); if (u.pathname === "/search/repositories") return r.fulfill({ json: { items: [1, 2, 3, 4, 5, 6].map(hit) } }); if (u.pathname.includes("/git/trees/")) { trees++; return trees > 3 ? r.fulfill({ status: 403, json: {} }) : r.fulfill({ json: { tree: [{ path: "README.md", type: "blob" }, { path: "examples/a.py", type: "blob" }] } }); } if (u.host.startsWith("raw.")) return r.fulfill({ body: "# Origami\norigami origami" }); return r.abort(); });
    const l = await d.newPage(); await l.goto(`${at}/github/?q=origami`); await l.locator(".magic-part").waitFor({ timeout: 6000 }).catch(() => bad.push("Find a repo: a half-finished search does not say so")); must((await l.locator(".magic-list li").count()) === 6, "Find a repo: a limit throws away results", await l.locator(".magic-list li").count()); await d.close();
  }
  // 6. Prompts: a picture for each, own words that are gone after a refresh, a copy that stays, and a prompt from chosen words.
  {
    const p = await open(390, 844, "/prompts/opening-board/", { reducedMotion: "no-preference", permissions: ["clipboard-read", "clipboard-write"] }), clip = () => p.evaluate(() => navigator.clipboard.readText());
    await p.locator("canvas[data-ready]").first().waitFor({ timeout: 8000 }).catch(() => bad.push("Prompts: no picture"));
    const ink = () => p.locator(".pd-see canvas").evaluate((c) => (c as HTMLCanvasElement).toDataURL().length), before = await ink();
    await p.locator(".pd-blanks input").first().fill("LUNCH"); await p.waitForTimeout(300); must((await p.locator(".pd-text").innerText()).includes('"LUNCH"'), "Prompts: own words are not in the text"); must((await ink()) !== before, "Prompts: the picture does not show the own words");
    await p.getByRole("button", { name: "Copy prompt" }).click(); must((await clip()).includes('"LUNCH"') && !(await clip()).includes("{"), "Prompts: the copied text is wrong");
    await p.getByRole("button", { name: "Edit the text" }).click(); await p.locator(".pd-text textarea").fill("My own version"); await p.getByRole("button", { name: "Save my copy" }).click();
    await p.reload(); must((await p.locator(".pd-text").innerText()).includes('"BRUNCH"'), "Prompts: a refresh does not bring the original back");
    await p.goto(`${at}/prompts/`); await p.locator("#mine summary").click(); must((await p.locator("#mine textarea").inputValue()) === "My own version", "Prompts: the saved copy is gone"); await p.locator("#mine").getByRole("button", { name: "Delete" }).click(); await p.getByRole("button", { name: "Undo" }).click(); must((await p.locator("#mine summary").count()) === 1, "Prompts: undo does not work");
    await p.goto(`${at}/prompts/video/`); must((await p.getByRole("button", { name: "Add Split-flap text" }).count()) === 0, "Prompts: a website effect is among the video effects"); for (const n of ["Dolly zoom", "Match cut"]) await p.getByRole("button", { name: `Add ${n}` }).click(); await p.getByRole("link", { name: "Put them in one prompt" }).click(); await p.waitForURL("**/prompts/build/video/**");
    await p.waitForTimeout(500); must(/Dolly zoom: the camera moves back[\s\S]*Match cut: end the first shot/.test(await p.locator(".pb-out pre").innerText()), "Prompts: the chosen effects are not in the built prompt"); must((await wide(p, 390)) <= 1, "Prompts: the builder is too wide");
    await p.goto(`${at}/prompts/dolly-zoom/`); await p.locator(".pd-see video[data-runs]").waitFor({ state: "attached", timeout: 8000 }).catch(() => bad.push("Prompts: the film does not play")); await p.getByRole("button", { name: "Pause the picture" }).click(); must(await p.locator(".pd-see video").evaluate((v) => (v as HTMLVideoElement).paused), "Prompts: the film does not stop");
    await p.locator(".pd-blanks input").first().fill("a blue teapot"); await p.getByRole("button", { name: "Copy prompt" }).click(); await p.waitForTimeout(200); const whole = await clip(); must(/one effect: dolly zoom[\s\S]*a blue teapot[\s\S]*One clean look[\s\S]*Output: one HTML file/.test(whole) && !/\{[a-z]/.test(whole), "Prompts: the prompt of one effect is not complete", whole.slice(0, 200)); await p.context().close();
    const still = await open(390, 844, "/prompts/dolly-zoom/", { reducedMotion: "reduce" }); await still.waitForTimeout(900); must((await still.locator("video").count()) === 0, "Prompts: a film moves although the visitor asked for less motion"); await still.context().close();
    { const u = await open(390, 844, "/ux/", { reducedMotion: "no-preference", permissions: ["clipboard-read", "clipboard-write"] }), clip = () => u.evaluate(() => navigator.clipboard.readText()), cards = u.locator(".pt-grid li[data-find]:not([hidden])");
      const every = await cards.count(); await u.getByPlaceholder("Find one of").fill("password"); await u.waitForTimeout(150); const some = await cards.count(); must(every > 100 && some > 0 && some < 6, `UX library: ${every} parts, and "password" finds ${some}`);
      await u.goto(`${at}/ux/amount/`); const part = u.locator(".live-big .ux"); await part.waitFor({ timeout: 8000 }); await part.getByRole("button").last().click(); must((await part.innerText()).includes("3"), "UX library: the part does not work when it is used");
      await u.getByRole("button", { name: "Copy code" }).click(); await u.waitForTimeout(150); must((await clip()).startsWith("<!doctype html>"), "UX library: the code is not copied");
      await u.getByRole("button", { name: "Copy for Figma" }).click(); await u.locator(".pt-do p", { hasText: "Figma" }).waitFor({ timeout: 6000 }); const svg = await clip(); must(svg.startsWith("<svg") && svg.includes("<text") && svg.includes("<rect") && (await u.evaluate((s) => !new DOMParser().parseFromString(s, "image/svg+xml").querySelector("parsererror"), svg)), "UX library: the Figma copy is not a whole drawing");
      await u.goto(`${at}/motion/words-rise/`); await u.locator(".live-big .ux.on").waitFor({ timeout: 8000 }).catch(() => bad.push("Motion library: nothing moves")); await u.getByRole("button", { name: "Pause the picture" }).click(); must((await u.locator(".live-big .ux.on").count()) === 0, "Motion library: it cannot be stopped"); await u.context().close();
      const calm = await open(390, 844, "/motion/words-rise/", { reducedMotion: "reduce" }); await calm.locator(".live-big .ux").waitFor(); await calm.waitForTimeout(300); must((await calm.locator(".live-big .ux.on").count()) === 0, "Motion library: it moves although the visitor asked for less"); await calm.context().close(); }
    const q = await open(1280, 860, "/prompts/build/psychology/"); await q.locator(".pb-field textarea").first().fill("Why we forget names"); for (const w of ["Attention", "Working memory"]) await q.locator(".pb-words .pill", { hasText: w }).first().click(); const made = await q.locator(".pb-out pre").innerText(); must(/Explain this to me: Why we forget names\.[\s\S]*- Attention: /.test(made), "Prompts: the psychology builder does not work", made.slice(0, 200)); await q.context().close();
  }
  // 7. Where people used to leave: the headline, the first step, the copy button, a lost search, long lists, the app question and the end of a job.
  {
    const h = await open(390, 844, "/", { reducedMotion: "no-preference" }); must((await h.locator("main h1").evaluate((e) => getComputedStyle(e).opacity)) === "1" && (await h.locator("main h1 i").first().evaluate((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && getComputedStyle(e).color !== "rgba(0, 0, 0, 0)"; })), "Home: the headline is not there at once"); must((await h.locator("main .film-words .button").count()) === 1, "Home: more than one main button"); await h.context().close();
    const w = await open(390, 844, "/tech/frontend/"); await w.getByRole("link", { name: "Learn the first word" }).click(); await w.waitForTimeout(700); must(await inView(w, ".focus:visible .swipe-act .button", 844), "Skill: the first word is not on the screen after the button"); await w.goBack(); must(await w.locator("h1").isVisible(), "Skill: Back does not lead to the overview"); await w.context().close();
    const fw = await open(390, 844, "/tech/backend/#words"); const card = async (dx: number) => { await fw.locator(".words .swipe").waitFor(); await fw.waitForTimeout(260); const r = (await fw.locator(".words .swipe").boundingBox())!, x = r.x + r.width / 2, y = r.y + 80; await fw.mouse.move(x, y); await fw.mouse.down(); await fw.mouse.move(x + dx, y + 4, { steps: 6 }); await fw.mouse.up(); await fw.waitForTimeout(320); };
    await fw.waitForTimeout(500); await card(-130); await card(130); await card(20); must(/3 of 5/.test(await fw.locator(".words-dots").innerText()), "Words: swiping does not work, or a small pull counts"); for (let n = 0; n < 3; n++) { await fw.getByRole("button", { name: n ? "I know it" : "Not yet", exact: true }).click(); await fw.waitForTimeout(320); }
    must((await fw.locator(".words-not dt").count()) === 2 && (await fw.locator(".words-got li").count()) === 3, "Words: the end does not show what was hard and what was known"); 
    await fw.getByRole("button", { name: "Five more" }).click(); must(/1 of 5/.test(await fw.locator(".focus:visible .words-dots").innerText()), "Words: there are no five more"); await fw.getByRole("button", { name: "Skip", exact: true }).click(); await fw.waitForTimeout(500); must(fw.url().endsWith("#play") && await fw.locator(".focus:visible .quick").isVisible(), "Skill: after the words comes something else than the game and the quick answers");
    await fw.getByRole("button", { name: "Next: Foundations" }).click(); await fw.waitForTimeout(900); must(fw.url().endsWith("#foundations") && (await fw.evaluate(() => scrollY)) < 5, "Skill: the next step does not open at its top"); await fw.evaluate(() => { location.hash = "ideas"; }); await fw.waitForTimeout(600); must((await fw.evaluate(() => (CSS as unknown as { highlights: Map<string, { size: number }> }).highlights.get("soft")?.size ?? 0)) > 0, "Words: hard words have no colour in the texts");
    await fw.evaluate(() => { localStorage.setItem("freeskills-recap:backend", "before"); localStorage.setItem("freeskills-path-v1", JSON.stringify([...JSON.parse(localStorage.getItem("freeskills-path-v1")!), ...["words", "foundations", "ideas", "tools", "build", "hired"].map((x) => `skill/backend/${x}`)])); location.hash = ""; }); await fw.reload(); await fw.waitForTimeout(900); await fw.getByRole("link", { name: "Continue" }).first().click(); await fw.getByRole("heading", { name: "First, a short warm-up" }).waitFor({ timeout: 8000 }).catch(() => bad.push("Words: no warm-up on the next day")); await fw.getByRole("button", { name: "Skip today" }).click(); await fw.getByRole("button", { name: "Finish the path" }).waitFor({ timeout: 5000 }).catch(() => bad.push("Words: the warm-up does not lead on")); await fw.getByRole("button", { name: "Finish the path" }).click(); await fw.locator(".won").waitFor({ timeout: 8000 }).catch(() => bad.push("Skill: nothing happens when the course is finished")); await fw.context().close();
    const ra = await open(390, 844, "/read-a-repo/"); await ra.locator("#ra-link").fill("https://github.com/pallets/itsdangerous/tree/main/src"); must(/read-a-repo skill on https:\/\/github\.com\/pallets\/itsdangerous\n/.test(await ra.locator(".ra-text").innerText()), "Read a repo: the link does not become a message"); await ra.locator("#ra-link").fill("https://gitlab.com/a/b"); must((await ra.locator(".ra-text").count()) === 0 && /not a repo link/.test(await ra.locator("#ra-say").innerText()), "Read a repo: a wrong link is not explained"); await ra.context().close();
    const rp = await open(390, 844, "/repos/transformer-in-plain-cpp/"); must((await rp.locator("main .next-step").getAttribute("href"))?.endsWith("/tech/ai/"), "Repo page: no way to the path behind it"); must((await rp.locator("h1").evaluate((h) => [...document.querySelectorAll("main article a")].filter((a) => h.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_PRECEDING).every((a) => !a.textContent!.startsWith("Next")))), "Repo page: a link away stands above the title"); await rp.context().close();
    const c = await open(390, 844, "/prompts/app/board-screen/"); must(await inView(c, ".pd-do .button", 844), "Prompt: Copy is not on the first screen of a phone"); must((await wide(c, 390)) <= 1, "Prompt: too wide"); await c.context().close();
    const f = await open(390, 844, "/prompts/app/"), seen = () => f.locator("li[data-find]:visible").count(), few = await seen(); must(few <= 80, `App parts: ${few} cards at once on a phone`); await f.locator("#ai-at-work [data-more]").click(); await f.waitForTimeout(200); must((await seen()) > few, "App parts: Show all does nothing");
    await f.getByPlaceholder("Find one of").fill("kanban"); await f.waitForTimeout(400); await f.locator("li[data-find]:visible a").first().click(); await f.waitForURL("**/prompts/app/board-screen/"); await f.goBack(); await f.waitForTimeout(700); must((await f.getByPlaceholder("Find one of").inputValue()) === "kanban" && (await seen()) < 5, "App parts: Back loses the search"); await f.context().close();
    const a = await open(390, 844, "/ai-skills/"); must((await a.locator(".lib-ask[open]").count()) === 0 && (await inView(a, ".lib-list li", 844)), "Skill library: no skill on the first screen"); await a.getByRole("button", { name: /^Get this skill/ }).first().click(); await a.locator(".lib-ask").getByText("Claude app", { exact: true }).click(); must(await a.locator(".lib-ask .lib-go").isVisible(), "Skill library: no button after the app is chosen"); await a.keyboard.press("Escape"); must((await a.locator(".lib-list .lib-go").first().innerText()).startsWith("Download"), "Skill library: the app is not remembered"); await a.context().close();
    const t = await open(390, 844, "/ai-skills/"); await t.getByRole("link", { name: "I look for work" }).click(); await t.waitForURL("**/ai-skills/for/job-seeker/"); await t.getByRole("button", { name: /^Get this skill/ }).first().click(); await t.locator(".lib-ask[open]").getByText("Claude app", { exact: true }).click(); const file = await t.locator(".lib-ask[open] .lib-go").getAttribute("href"); must(file?.endsWith(".zip") && existsSync(join("out", new URL(file, at).pathname)), "Skills by job: no download for the Claude app", file);
    await t.keyboard.press("Escape"); for (const a of await t.locator(".job-way a").all()) { const to = new URL((await a.getAttribute("href"))!, at).pathname; must(existsSync(join("out", to, "index.html")), "Skills by job: a step of the path leads nowhere", to); } must((await wide(t, 390)) <= 1, "Skills by job: too wide"); await t.context().close();
    const j = await open(390, 844, "/jobs/"); const [out] = await Promise.all([j.context().waitForEvent("page"), j.locator(".jobs16 li a").first().click()]); await out.close(); const go = j.locator(".job-next a"); await go.waitFor({ timeout: 3000 }).catch(() => bad.push("Jobs: nothing to do after a job was opened")); must(existsSync(join("out", new URL(await go.getAttribute("href") ?? "/", at).pathname, "index.html")), "Jobs: the way to practise leads nowhere", await go.getAttribute("href")); await j.context().close();
  }
  await browser.close(); server.close();
  if (bad.length) { console.error([...new Set(bad)].join("\n")); process.exit(1); }
  console.log(`Home, Learn, Jobs, Find a repo and Prompts do what a visitor expects${data ? "" : ". The openings were empty, so the city search was not tested"}`);
}
main().catch((e) => { console.error(e); process.exit(1); });

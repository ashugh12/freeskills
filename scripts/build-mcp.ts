/** After the site is built: puts the helper for AI apps beside it, as one file for npx and one that Claude Desktop installs with a click. */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build } from "esbuild";

const pkg = JSON.parse(readFileSync("mcp/package.json", "utf8")), define = { VERSION: JSON.stringify(pkg.version) };
const dir = mkdtempSync(join(tmpdir(), "mcp-")), npm = join(dir, "npm"), app = join(dir, "app");
const run = (cmd: string, args: string[], cwd?: string) => execFileSync(cmd, args, { cwd, stdio: ["ignore", "pipe", "inherit"] }).toString();

/** The film player for the chat, as one page that loads nothing: code, letters and all. */
async function view() {
  const js = (await build({ entryPoints: ["lib/studio/chat.ts"], bundle: true, write: false, minify: true, format: "iife", target: "es2022", legalComments: "none", alias: { "@": process.cwd() }, define: { SITE: JSON.stringify(process.env.FILM_SITE ?? "https://thefreeskills.com") } })).outputFiles[0].text, b64 = (f: string) => readFileSync(f).toString("base64");
  const face = (name: string, more: string, f: string) => `@font-face{font-family:"${name}";${more};src:url(data:font/woff2;base64,${b64(f)}) format("woff2")}`;
  writeFileSync("out/film.html", readFileSync("mcp/film.html", "utf8").replace("/*FONTS*/", () => face("Studio Sans", "font-weight:400 700", "node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2") + face("Studio Serif", "font-style:italic", "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2")).replace("/*CODE*/", () => js.replace(/<\/script/g, "<\\/script")));
}
async function main() {
  await view();
  mkdirSync(npm); mkdirSync(join(app, "server"), { recursive: true });
  const made = await build({ entryPoints: ["mcp/stdio.ts"], bundle: true, platform: "node", target: "node20", format: "esm", minify: true, legalComments: "none", metafile: true, define, outfile: join(npm, "index.mjs"), banner: { js: '#!/usr/bin/env node\nimport { createRequire as __r } from "node:module"; const require = __r(import.meta.url);' } });
  const used = [...new Set(Object.keys(made.metafile.inputs).flatMap((f) => /^(.*node_modules\/(?:@[^/]+\/)?[^/]+)\//.exec(f)?.[1] ?? []))];
  writeFileSync(join(npm, "LICENSES.txt"), used.map((p) => { const name = p.split("node_modules/").pop(), file = ["LICENSE", "LICENSE.md", "LICENSE.txt", "license"].map((x) => join(p, x)).find(existsSync); return `${name}\n\n${file ? readFileSync(file, "utf8") : JSON.parse(readFileSync(join(p, "package.json"), "utf8")).license}`; }).join("\n\n---\n\n"));
  writeFileSync(join(npm, "package.json"), JSON.stringify(pkg, null, 2));
  const tgz = JSON.parse(run("npm", ["pack", "--json", "--silent"], npm))[0].filename;
  renameSync(join(npm, tgz), join(dir, "freeskills-mcp.tgz")); cpSync(join(dir, "freeskills-mcp.tgz"), "out/freeskills-mcp.tgz");

  cpSync(join(npm, "index.mjs"), join(app, "server/index.mjs")); cpSync(join(npm, "LICENSES.txt"), join(app, "LICENSES.txt")); cpSync("assets/mcp/icon.png", join(app, "icon.png"));
  writeFileSync(join(app, "manifest.json"), JSON.stringify({
    manifest_version: "0.3", name: "freeskills", display_name: "FreeSkills", version: pkg.version, description: pkg.description,
    long_description: "Learn a skill inside Claude, step by step. FreeSkills gives Claude the keywords, the trusted free sources in order, short lessons, open roles and a prompt library with films from thefreeskills.com. It only reads public pages. It needs no login and sends nothing about you.",
    author: { name: "FreeSkills", url: "https://thefreeskills.com/" }, repository: { type: "git", url: "https://github.com/ashugh12/freeskills" }, homepage: pkg.homepage, icon: "icon.png",
    server: { type: "node", entry_point: "server/index.mjs", mcp_config: { command: "node", args: ["${__dirname}/server/index.mjs"], env: {} } },
    tools: [["list_skills", "All skills and subjects"], ["get_skill", "The path, the keywords or the project of one skill"], ["use_skill", "A skill that does a job: UX laws, production ready, talking video and more"], ["explain_word", "A word in plain language"], ["practise_words", "Random keywords to quiz you"], ["find_prompt", "Whole prompts for effects and finished pieces, with films"], ["find_part", "Tested parts for apps and pages, with code or a prompt"], ["build_prompt", "One clear prompt from exact words"], ["plan_video", "A storyboard that works, for your idea"], ["list_scenes", "All scenes of a video, and how they are made"], ["make_video", "A finished video with sound, in the chat"], ["get_lesson", "One short lesson"], ["find_jobs", "Open roles, with links"]].map(([name, description]) => ({ name, description })), prompts_generated: true,
    keywords: ["learning", "free", "skills", "roadmap"], compatibility: { platforms: ["darwin", "win32", "linux"], runtimes: { node: ">=20" } },
  }, null, 2));
  run("npx", ["--no-install", "mcpb", "pack", app, join(process.cwd(), "out/freeskills.mcpb")]);
  // Built here so that a mistake in it stops the publish. Cloudflare builds its own copy from the same file.
  await build({ entryPoints: ["mcp/worker.ts"], bundle: true, platform: "browser", conditions: ["workerd", "worker", "browser"], format: "esm", minify: true, define, outfile: "mcp/dist/worker.js" });
  rmSync(dir, { recursive: true });
  console.log(`the helper for AI apps ${pkg.version} is in out/`);
}
main().catch((e) => { console.error(e); process.exit(1); });

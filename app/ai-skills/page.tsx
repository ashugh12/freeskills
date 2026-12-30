import type { Metadata } from "next";
import Link from "@/components/Go";
import { Library, type Item } from "@/components/Library";
import { SkillSwitch } from "@/components/SkillSwitch";
import { installLine, installName } from "@/lib/install";
import { learn } from "@/lib/skill-list";
import { formatDate } from "@/components/Lesson";
import { aiGroups, aiSkills, command, pins } from "@/content/ai-skills";
import checked from "@/content/ai-skills-checked.json";
import { shareCard } from "@/lib/share";
import { Trail } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free skill library for Claude, Codex and Cursor",
  description: `${learn.length + aiSkills.length} free agent skills: ${learn.length} that teach you, and ${aiSkills.length} for SEO, design, writing and code. Safety scanned. Download one or copy a line.`,
  ...shareCard("ai-skills"),
  alternates: { canonical: `${site.url}/ai-skills/` },
};

const items: Item[] = [
  ...learn.map((x): Item => ({ id: x.id, kind: "learn", group: x.group, name: x.name, line: x.line, icon: x.icon, href: x.href, command: installLine(x.id), zip: `${site.basePath}/skills/${installName(x.id)}.zip` })),
  ...aiGroups.flatMap((g) => g.skills.map((k): Item => ({ id: k.name, kind: "work", group: g.name, name: k.title, line: k.card, icon: g.icon, href: `/ai-skills/${g.id}/`, command: command(k), by: pins[k.repo].by }))),
];

export default function AiSkills() {
  return (
    <div className="choose aik wrap">
      <Trail to={[["Skills for your AI", "/ai-skills/"]]} />
      <SkillSwitch on="ai" />
      <h1>Skills for your AI</h1>
      <p className="lead">Give one to your AI app, and it teaches you or does a job well. Free.</p>
      <Library items={items} how={{
        claude: <><ol><li>Press Download on a skill.</li><li>In Settings, Capabilities, turn on Create and edit files.</li><li>Open Plugins, press Add, then Upload plugin, and choose the file.</li></ol><p>Some people still see Customize there. Choose Skills in it, then the plus button. The skills made by other people have no download. They need Claude Code, Codex or Cursor.</p></>,
        code: <><ol><li>Press Copy install line.</li><li>Open a terminal in your project folder.</li><li>Paste the line, press Enter and choose your app.</li></ol><p>You need <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer">Node.js</a> 22.20 or newer.</p></>,
        chat: <><ol><li>Open the page of a skill.</li><li>Press Copy this skill.</li><li>Paste it as your first message.</li></ol><p>It works in every chat. Nothing is installed.</p></>,
      }} />
      <p className="lib-connect">For lessons and new jobs inside the chat, <Link href="/connect/">connect FreeSkills</Link>. That is for people who like to set things up.</p>
      <section className="about-more">
        <h2>Good to know</h2>
        <details name="aik"><summary>What is a skill?</summary><p>A folder with a text file that tells an AI how to do one job well. Claude Code, Codex, Cursor, Gemini CLI and many other apps can read it. You need no new account.</p></details>
        <details name="aik"><summary>Is it safe?</summary><p>No check can promise that. Our lessons are plain text, without any program. Our Harbor skill has one, and it runs only when you or your AI start it. For the {aiSkills.filter((s) => !s.repo.startsWith("ashugh12/")).length} by other people, this is what we did: we looked at what each skill is for, which scripts it has and what it loads from the internet. Then we scanned the whole folder with <a href="https://github.com/ashugh12/skill-safety-lint" target="_blank" rel="noopener noreferrer">skill-safety-lint</a>, a free tool by the maker of FreeSkills. It looks for hidden text, stolen data, downloads that run by themselves and leaked keys. A skill with an error is not listed. Last scan: {formatDate(checked.on)}.</p><p>Each command names the exact version we scanned, so a later change cannot reach you by itself. A skill still works with the rights of your AI app, so read it first, and say no when the app asks for something odd.</p></details>
        <details name="aik"><summary>What does the installer do?</summary><p>It is <a href="https://github.com/vercel-labs/skills" target="_blank" rel="noopener noreferrer">skills</a>, an open source program by Vercel. It copies the folder of the skill into your project. It counts installs without your name. To switch that off, set DISABLE_TELEMETRY=1.</p></details>
        <details name="aik"><summary>How do I remove one?</summary><p>Run npx skills remove in the same folder and pick it from the list.</p></details>
        <details name="aik"><summary>Can I check a skill of my own?</summary><p>Yes. Run npx skill-safety-lint and the path of the folder. It works on your computer and sends nothing away.</p></details>
        <details name="aik"><summary>Did anybody pay to be here?</summary><p>No. The skills with a name on the card belong to that person or company. FreeSkills is not connected to them.</p></details>
      </section>
    </div>
  );
}

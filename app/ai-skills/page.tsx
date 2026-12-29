import type { Metadata } from "next";
import { CommandLine } from "@/components/AiSkillCard";
import { formatDate } from "@/components/Lesson";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { aiGroups, aiSkills } from "@/content/ai-skills";
import checked from "@/content/ai-skills-checked.json";
import { shareCard } from "@/lib/share";
import { slugs } from "@/lib/skill-list";
import { Trail } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free AI skills for Claude, Codex and Cursor",
  description: `${aiSkills.length} free, open source agent skills for SEO, design, writing and code. Each one is safety scanned and installs with one command.`,
  ...shareCard("ai-skills"),
  alternates: { canonical: `${site.url}/ai-skills/` },
};

export default function AiSkills() {
  return (
    <div className="choose aik wrap">
      <Trail to={[["AI skills", "/ai-skills/"]]} />
      <h1>Give your AI a skill</h1>
      <p className="lead">Copy one line. Your AI can do the job from then on.</p>
      <ul className="bt">{aiGroups.map((g) => <li key={g.id}><Link href={`/ai-skills/${g.id}/`}><Picture slug={g.icon} /><span><strong>{g.name}</strong><span>{g.line}</span></span></Link></li>)}</ul>
      <section className="aik-own">
        <h2>Or let it teach you</h2>
        <p>All {slugs.length} FreeSkills skills work the same way. This line shows you the list, and you pick.</p>
        <CommandLine text="npx skills add ashugh12/freeskills" id="freeskills" />
      </section>
      <section className="about-more">
        <h2>Good to know</h2>
        <details name="aik"><summary>What is a skill?</summary><p>A folder with a text file that tells an AI how to do one job well. Claude Code, Codex, Cursor, Gemini CLI and many other apps can read it. You need no new account.</p></details>
        <details name="aik"><summary>Is it safe?</summary><p>No check can promise that. This is what we did: we looked at what each skill is for, which scripts it has and what it loads from the internet. Then we scanned the whole folder with <a href="https://github.com/ashugh12/skill-safety-lint" target="_blank" rel="noopener noreferrer">skill-safety-lint</a>, a free tool by the maker of FreeSkills. It looks for hidden text, stolen data, downloads that run by themselves and leaked keys. A skill with an error is not listed. Last scan: {formatDate(checked.on)}.</p><p>Each command names the exact version we scanned, so a later change cannot reach you by itself. A skill still works with the rights of your AI app, so read it first, and say no when the app asks for something odd.</p></details>
        <details name="aik"><summary>How do I run the command?</summary><p>Install <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer">Node.js</a> 22.20 or newer. Open a terminal in your project, paste the line and choose your app. The installer is <a href="https://github.com/vercel-labs/skills" target="_blank" rel="noopener noreferrer">skills</a>, an open source program by Vercel. It counts installs without your name. To switch that off, set DISABLE_TELEMETRY=1.</p></details>
        <details name="aik"><summary>I only use a chat in the browser</summary><p>Press Read it first, copy the text and paste it at the start of your chat. The simple skills work well like this. The ones with many files need an app on your computer.</p></details>
        <details name="aik"><summary>How do I remove one?</summary><p>Run npx skills remove in the same folder and pick it from the list.</p></details>
        <details name="aik"><summary>Can I check a skill of my own?</summary><p>Yes. Run npx skill-safety-lint and the path of the folder. It works on your computer and sends nothing away.</p></details>
        <details name="aik"><summary>Did anybody pay to be here?</summary><p>No. The skills belong to the people named on each card. FreeSkills is not connected to them.</p></details>
      </section>
    </div>
  );
}

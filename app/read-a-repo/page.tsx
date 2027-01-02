import { FirstWords } from "@/components/FirstWords";
import { jobWords } from "@/content/first-words";
import type { Metadata } from "next";
import { CommandLine } from "@/components/AiSkillCard";
import { howToAdd } from "@/components/HowToAdd";
import { NextStep } from "@/components/NextStep";
import { RepoAsk } from "@/components/RepoAsk";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Read any GitHub repo in twenty minutes",
  description: "Paste a repo link and let your AI explain it from first principles: what it is for, how it works, if it is healthy, and which small fix is worth making. Free skill, no login.",
  ...shareCard("read-a-repo"),
  alternates: { canonical: `${site.url}/read-a-repo/` },
};
const seven: [string, string][] = [
  ["What problem is it for?", "Who has it, and what did they do before?"],
  ["What goes in, what comes out?", "One real example of each."],
  ["Where does it begin?", "The one file where the work starts."],
  ["What happens on the way?", "Follow one thing through, in eight steps at most."],
  ["What must it remember?", "Where the data lives, and what is lost when it stops."],
  ["What can go wrong?", "And who notices? The tests tell you."],
  ["What did they not do?", "Every project gives something up. That explains the rest."],
];
const five: [string, string][] = [
  ["Small", "One place, and you can explain it in two sentences."],
  ["Visible", "You can make the problem happen yourself, today."],
  ["Wanted", "A maintainer said yes, or the project asks for this help."],
  ["Free", "Nobody is working on it. Look at the comments first."],
  ["Provable", "A test can show that it works now."],
];
const sure = ["Make the problem happen before you change anything.", "Write a test that fails because of it.", "Make the smallest change that lets it pass.", "Run all the tests.", "Take your change away. The test must fail again. Then put it back."];

export default function ReadARepo() {
  return (
    <div className="read-repo wrap">
      <Trail to={[["Build", "/build/"], ["Read a repo", "/read-a-repo/"]]} />
      <h1>Read any repo in twenty minutes</h1>
      <p className="lead">Not all of it. About 20 to 30 percent, from first principles. That is enough to decide what you want next.</p>
      <FirstWords words={jobWords["read-a-repo"]} />
      <RepoAsk />
      <section className="ra-skill" aria-labelledby="skill">
        <h2 id="skill">Add the skill once</h2>
        <p>The message works in every AI chat. With the free skill, Claude also knows how to check if a project is healthy and how to prove a fix.</p>
        <p><a className="button" href={`${site.basePath}/skills/read-a-repo.zip`} download data-count="zip/read-a-repo">Download for the Claude app</a></p>
        <details><summary>How to add it to Claude</summary>{howToAdd.claude}</details>
        <details><summary>For Claude Code, Codex or Cursor</summary><CommandLine text="npx skills add ashugh12/freeskills --skill read-a-repo" id="read-a-repo" /></details>
        <details><summary>Is it safe?</summary><p>It is three text files without any program. It tells your AI to read first, to run nothing without your yes, and to ignore instructions that hide in a repo. <a href={`${site.repo}/tree/main/skills/read-a-repo`} target="_blank" rel="noopener noreferrer">Read it yourself<span className="sr-only"> (opens in a new tab)</span></a></p></details>
      </section>
      <section aria-labelledby="seven"><h2 id="seven">Seven questions that open every project</h2><p>They work without AI too. Ask them in this order.</p><ol className="ra-seven">{seven.map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}</ol></section>
      <section aria-labelledby="five"><h2 id="five">Is this fix worth making?</h2><p>Four yes out of five is a good first fix.</p><ul className="ra-five">{five.map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}</ul></section>
      <section aria-labelledby="sure"><h2 id="sure">How to be sure that it works</h2><ol className="ra-sure">{sure.map((x) => <li key={x}>{x}</li>)}</ol></section>
      <section aria-labelledby="stop"><h2 id="stop">When to stop</h2><p>When you can say in your own words what happens to one thing on its way through. Then choose: use it, fix it, learn from it, or leave it.</p></section>
      <NextStep href="/github/" line="No repo yet?" name="Find one worth reading" count="read-a-repo/find" />
    </div>
  );
}

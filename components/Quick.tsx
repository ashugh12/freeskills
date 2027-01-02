import Link from "@/components/Go";
import { notes } from "@/content/foundation-notes";
import type { Branch } from "@/content/branches";
import type { Subject } from "@/content/people/subjects";
import { packs } from "@/content/people/humanities";
import type { Pick } from "@/content/picks/types";
import type { Skill } from "@/content/skills";
import { libraries } from "@/lib/reads";
import { an, plain } from "@/lib/seo";

type Lesson = { slug: string; title: string };
type Ask = [question: string, answer: string];
const cost: Ask = ["Is it really free?", "FreeSkills is free, with no login. The sources we start with are free to learn from. Some outside certificates and tools also have paid options, so look at their page before you sign up."];
const order = (list: { title: string; by: string }[]) => list.map((x, i) => `${i + 1}. ${x.title} (${x.by})`).join(" ");

/** The questions people type into a search box, answered in two lines each, from what the page already says. */
function Quick({ asks, lessons, root, open = 0, also }: { also?: [title: string, href: string]; asks: Ask[]; lessons: Lesson[]; root: string; /** How many of the first answers are open. */ open?: number }) {
  return (
    <section className="about-more quick">
      <h2>Quick answers</h2>
      {[...asks, cost].map(([q, a], i) => <details key={q} open={i < open}><summary>{q}</summary><p>{a}</p></details>)}
      {lessons.length > 0 && <details><summary>All {lessons.length} short lessons</summary><ul>{lessons.map((l) => <li key={l.slug}><Link href={`${root}${l.slug}/`}>{l.title}</Link></li>)}</ul></details>}
      {also && <p><Link href={also[1]}>{also[0]}</Link></p>}
    </section>
  );
}

export function QuickSkill({ k }: { k: Skill }) {
  const days = notes[k.slug].reduce((n, t) => n + t.days, 0);
  return <Quick root={`/tech/${k.slug}/`} lessons={libraries[k.slug]?.reads ?? []} also={["eval-engineer", "agentic-engineer", "ai"].includes(k.slug) ? ["Compare 17 evaluation methods", "/evaluation-methods/"] : undefined} asks={[
    [`What does ${an(k.name)} do?`, `${k.line} On a normal day: ${k.day[0].toLowerCase()}${k.day.slice(1)}`],
    [`How do I become ${an(k.name)} for free?`, `Learn the keywords, then take these in order. ${order(k.foundations)}. Then build one thing: ${plain(k.build.title)}.`],
    ["How long does the start take?", `About ${days} days at two hours a day, if you take only the parts we list. This is our estimate for a beginner. Getting good takes longer, and it comes from building.`],
    ["What do job posts ask for?", `${k.jobs.ask.join("; ")}. Search for these titles: ${k.jobs.titles.join(", ")}.`],
  ]} />;
}
export function QuickBranch({ b }: { b: Branch }) {
  return <Quick root={`/tech/${b.slug}/`} lessons={libraries[b.slug]?.reads ?? []} open={b.asks ? 2 : 0} asks={[
    ...(b.asks ?? []),
    [`What is ${plain(b.name)} about?`, b.line],
    [`How do I learn ${plain(b.name)} for free?`, `Learn the keywords, then take these in order. ${order(b.steps)}.`],
  ]} />;
}
export function QuickPick({ p, first }: { p: Pick; first: string[] }) {
  return <Quick root={`/picks/${p.id}/`} lessons={p.stages.flatMap((s) => s.reads)} asks={[
    [p.kind === "hot" ? `What does ${an(p.who ?? p.name)} do?` : `What is ${plain(p.name)}?`, p.lead],
    [p.kind === "hot" ? `How do I become ${an(p.who ?? p.name)} for free?` : `How do I learn ${plain(p.name)} for free?`, `Follow the map in order: ${p.stages.map((s, i) => `${i + 1}. ${s.name}`).join(" ")}. Begin with: ${first.join("; ")}. Then do the project: ${plain(p.make.title)}.`],
    ["How long does it take?", `About ${p.days} days at two hours a day for the whole map and a small project. This is our estimate for somebody who can code a little.`],
    ["Is it easy to get a job with it?", p.honest.map(([x]) => x).join(" ")],
    ["What do job posts ask for?", `${p.asks.join("; ")}. Search for these titles: ${p.titles.join(", ")}.`],
  ]} />;
}
export function QuickSubject({ s }: { s: Subject }) {
  const days = s.base.reduce((n, x) => n + x[4], 0);
  return <Quick root="/fields/humanities/" lessons={packs.find((p) => p.id === s.id)!.reads} asks={[
    [`What is ${plain(s.name)} about?`, s.lead],
    [`How do I learn ${plain(s.name)} for free?`, `Learn the keywords, then take these in order. ${order(s.base.map(([title, by]) => ({ title, by })))}. Then make one thing: ${plain(s.make.title)}.`],
    ["How long does the start take?", `About ${days} days at two hours a day, if you take only the parts we list. This is our estimate for a beginner.`],
    ["What work can it lead to?", `Search for these titles: ${s.titles.join(", ")}.`],
  ]} />;
}
export const QuickHumanities = () => <Quick root="/fields/humanities/" lessons={packs.flatMap((p) => p.reads)} asks={[
  ["Which subjects are here?", `${packs.slice(1).map((p) => p.name).join(", ")}. Each one has its own page with keywords, free courses in order and lessons.`],
  ["Will AI do the thinking for me?", "No. The prompts make it ask you questions and check your sources. You read, decide and write."],
]} />;

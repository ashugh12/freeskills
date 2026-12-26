import { Away } from "@/components/Away";
import type { ReactNode } from "react";
import { AiWork } from "@/components/AiWork";
import { Joins, Packs, PromptLab, Race, RoleCards, Rooms, Stack } from "@/components/FrontendParts";
import { docsRoom, giveRoom } from "@/components/Guide";
import { Videos } from "@/components/BackendParts";
import { Playground } from "@/components/Playground";
import { blanks, joins, roles, steps, think } from "@/content/frontend/build";
import { packs } from "@/content/frontend/ideas";
import { kit } from "@/content/frontend/kit";
import { aiNote, aiTools, libs, repos, sizes, sizesNote, videos } from "@/content/frontend/tools";
import type { Skill } from "@/content/skills";

const brief = ({ slug, title, hook }: { slug: string; title: string; hook: string }) => ({ slug, title, hook });
const Out = ({ url, children }: { url: string; children: ReactNode }) => <a href={url} target="_blank" rel="noopener noreferrer">{children}<Away url={url} /></a>;

type Group = { id: string; name: string; line: string; tools: { name: string; by: string; url: string; best: string; gives: string; watch: string }[] };
export const AiTools = ({ groups }: { groups: Group[] }) => <div className="ai-tools">{groups.map((g) => <section key={g.id}><h3>{g.name}</h3><p>{g.line}</p><ul>{g.tools.map((t) => <li key={t.name}><h4><Out url={t.url}>{t.name}</Out> <small>{t.by}</small></h4><p>{t.best}.</p><p><b>You get</b> {t.gives.charAt(0).toLowerCase() + t.gives.slice(1)}.</p><p><b>Watch out.</b> {t.watch}</p></li>)}</ul></section>)}</div>;
export const RepoCards = ({ repos }: { repos: { repo: string; name: string; why: string; read: string }[] }) => <ul className="repo-cards">{repos.map((r) => <li key={r.repo}><h3><Out url={`https://github.com/${r.repo}`}>{r.name}</Out></h3><p>{r.why}</p><p className="repo-read">{r.read}</p></li>)}</ul>;

export const FrontendHero = ({ area }: { area: ReactNode }) => (
  <header className="hero-pit">
    <Playground cards={kit.map((c) => ({ ...brief(c), tone: c.tone }))}>
      {area}
      <h1>Frontend engineer</h1>
      <p className="lead">AI writes most of the code now. Your work is to understand people, know what good design is, and ask for it clearly.</p>
      <p className="pit-hint">The cards are your design kit. Open one for words, prompts and repos.</p>
    </Playground>
  </header>
);

export const deepBody = ({ k, compete, certificates }: { k: Skill; compete: ReactNode; certificates: ReactNode }): Record<string, [string, ReactNode]> => ({
  ideas: ["Know enough to judge", <Rooms key="i" rooms={[
    { id: "read", name: "Read", body: <Packs packs={packs.map(({ id, name, line, reads }) => ({ id, name, line, cards: reads.map(brief) }))} /> },
    { id: "watch", name: "Watch", body: <Videos videos={videos} /> },
  ]} />],
  tools: ["Pick tools on purpose", <Rooms key="t" rooms={[
    { id: "stack", name: "What stands on what", body: <><p className="lead">Tap a library. What it needs lights up below it.</p><Stack libs={libs} /></> },
    docsRoom("frontend"),
    { id: "weight", name: "How heavy", body: <><p className="lead">Your visitor pays for every library you add.</p><Race sizes={sizes} note={sizesNote} /></> },
    { id: "bot", name: "AI tools", body: <><p className="lead">Three jobs, three kinds of tool. You need one from each at most.</p><AiTools groups={aiTools} /><p className="fine">{aiNote}</p></> },
    giveRoom("frontend", <RepoCards repos={repos} />),
  ]} />],
  build: ["Make something only you would make", <Rooms key="b" rooms={[
    { id: "think", name: "Think first", body: <><p className="lead">Five questions before any prompt.</p><ol className="think">{think.map(([q, h]) => <li key={q}><strong>{q}</strong><span>{h}</span></li>)}</ol></> },
    { id: "make", name: "Prompt it", body: <PromptLab blanks={blanks} steps={steps} /> },
    { id: "join", name: "Join it", body: <><p className="lead">Frontend gets rare when you join it with something else.</p><Joins cards={joins.map((j) => ({ ...brief(j), path: j.path }))} /></> },
    { id: "compete", name: "Compete", body: compete },
  ]} />],
  hired: ["Which one is you?", <div key="h"><p className="lead">Point at a card, or tap it, and it turns over. Years are typical, not a rule.</p><RoleCards roles={roles} /><p className="fine">Also look at <Out url="https://www.ycombinator.com/jobs/role/software-engineer">startup jobs on Y Combinator</Out> and the monthly <Out url="https://news.ycombinator.com/submitted?id=whoishiring">Who is hiring thread</Out>.</p><AiWork slug="frontend" /><h3 className="sub">Certificates worth having</h3>{certificates}{k.jobs.more && null}</div>],
});

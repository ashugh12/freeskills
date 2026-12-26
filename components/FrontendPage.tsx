import { dot } from "@/lib/pieces";
import { T } from "@/lib/say";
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
import { aiNote, aiTools, libs, repos, sizes, sizesNote, videos, videosIn } from "@/content/frontend/tools";
import type { Lang } from "@/lib/lang";
import { translate } from "@/lib/translate";
import type { Skill } from "@/content/skills";

const brief = ({ slug, title, hook }: { slug: string; title: string; hook: string }) => ({ slug, title, hook });
const Out = ({ url, children }: { url: string; children: ReactNode }) => <a href={url} target="_blank" rel="noopener noreferrer">{children}<Away url={url} /></a>;

type Group = { id: string; name: string; line: string; tools: { name: string; by: string; url: string; best: string; gives: string; watch: string }[] };
export const AiTools = ({ groups, plain = true }: { groups: Group[]; plain?: boolean }) => <div className="ai-tools">{groups.map((g) => <section key={g.id}><h3>{g.name}</h3><p>{g.line}</p><ul>{g.tools.map((t) => <li key={t.name}><h4><Out url={t.url}>{t.name}</Out> <small>{t.by}</small></h4><p>{t.best}{dot(t.best)}</p><p><b><T>You get</T></b> {plain ? t.gives.charAt(0).toLowerCase() + t.gives.slice(1) : t.gives}{dot(t.gives)}</p><p><b><T>Watch out.</T></b> {t.watch}</p></li>)}</ul></section>)}</div>;
export const RepoCards = ({ repos }: { repos: { repo: string; name: string; why: string; read: string }[] }) => <ul className="repo-cards">{repos.map((r) => <li key={r.repo}><h3><Out url={`https://github.com/${r.repo}`}>{r.name}</Out></h3><p>{r.why}</p><p className="repo-read">{r.read}</p></li>)}</ul>;

export const FrontendHero = ({ area, lang }: { area: ReactNode; lang: Lang }) => (
  <header className="hero-pit">
    <Playground cards={translate(lang, kit).map((c) => ({ ...brief(c), tone: c.tone }))}>
      {area}
      <h1>{translate(lang, "Frontend engineer")}</h1>
      <p className="lead"><T>AI writes most of the code now. Your work is to understand people, know what good design is, and ask for it clearly.</T></p>
      <p className="pit-hint"><T>The cards are your design kit. Open one for words, prompts and repos.</T></p>
    </Playground>
  </header>
);

export const deepBody = ({ k, lang, compete, certificates }: { k: Skill; lang: Lang; compete: ReactNode; certificates: ReactNode }): Record<string, [string, ReactNode]> => { const tr = <X,>(x: X) => translate(lang, x); return ({
  ideas: [tr("Know enough to judge"), <Rooms key="i" rooms={[
    { id: "read", name: tr("Read"), body: <Packs packs={tr(packs).map(({ id, name, line, reads }) => ({ id, name, line, cards: reads.map(brief) }))} /> },
    { id: "watch", name: tr("Watch"), body: <Videos videos={[...(videosIn[lang] ?? []), ...tr(videos)]} /> },
  ]} />],
  tools: [tr("Pick tools on purpose"), <Rooms key="t" rooms={[
    { id: "stack", name: tr("What stands on what"), body: <><p className="lead"><T>Tap a library. What it needs lights up below it.</T></p><Stack libs={tr(libs)} /></> },
    docsRoom("frontend", lang),
    { id: "weight", name: tr("How heavy"), body: <><p className="lead"><T>Your visitor pays for every library you add.</T></p><Race sizes={tr(sizes)} note={tr(sizesNote)} /></> },
    { id: "bot", name: tr("AI tools"), body: <><p className="lead"><T>Three jobs, three kinds of tool. You need one from each at most.</T></p><AiTools groups={tr(aiTools)} plain={lang === "en"} /><p className="fine">{tr(aiNote)}</p></> },
    giveRoom("frontend", lang, <RepoCards repos={tr(repos)} />),
  ]} />],
  build: [tr("Make something only you would make"), <Rooms key="b" rooms={[
    { id: "think", name: tr("Think first"), body: <><p className="lead"><T>Five questions before any prompt.</T></p><ol className="think">{tr(think).map(([q, h]) => <li key={q}><strong>{q}</strong><span>{h}</span></li>)}</ol></> },
    { id: "make", name: tr("Prompt it"), body: <PromptLab blanks={tr(blanks)} steps={tr(steps)} /> },
    { id: "join", name: tr("Join it"), body: <><p className="lead"><T>Frontend gets rare when you join it with something else.</T></p><Joins cards={tr(joins).map((j) => ({ ...brief(j), path: j.path }))} /></> },
    { id: "compete", name: tr("Compete"), body: compete },
  ]} />],
  hired: [tr("Which one is you?"), <div key="h"><p className="lead"><T>Point at a card, or tap it, and it turns over. Years are typical, not a rule.</T></p><RoleCards roles={tr(roles)} /><p className="fine"><T>Also look at</T>{" "}<Out url="https://www.ycombinator.com/jobs/role/software-engineer"><T>startup jobs on Y Combinator</T></Out> {" "}<T>and the monthly</T>{" "}<Out url="https://news.ycombinator.com/submitted?id=whoishiring"><T>Who is hiring thread</T></Out>.</p><AiWork slug="frontend" /><h3 className="sub"><T>Certificates worth having</T></h3>{certificates}{k.jobs.more && null}</div>],
}); };

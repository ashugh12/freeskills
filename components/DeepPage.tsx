import { Icon as Picture } from "@/components/Icon";
import type { ReactNode } from "react";
import { AiWork } from "@/components/AiWork";
import { Detective, Shelves, Videos } from "@/components/BackendParts";
import { DeepTeacher } from "@/components/DeepTeacher";
import { AiTools, RepoCards } from "@/components/FrontendPage";
import { Joins, Packs, PromptLab, RoleCards, Rooms } from "@/components/FrontendParts";
import { docsRoom, giveRoom } from "@/components/Guide";
import { Machine } from "@/components/Machine";
import { aiTools } from "@/content/backend/tools";
import { blanksOf, stepsOf } from "@/content/deep/tools";
import type { Deep } from "@/content/deep/types";

export const DeepHero = ({ slug, name, area, d }: { slug: string; name: string; area: ReactNode; d: Deep }) => (
  <>
    <header className="hero-back"><div><Picture slug={slug} big />{area}<h1>{name}</h1><p className="lead">{d.lead}</p></div><DeepTeacher t={d.teacher} /></header>
    <Machine scene={d.scene} />
  </>
);
export const bodyOf = ({ slug, d, compete, certificates }: { slug: string; d: Deep; compete: ReactNode; certificates: ReactNode }): Record<string, [string, ReactNode]> => ({
  ideas: [d.ask.ideas, <Rooms key="i" rooms={[
    { id: "read", name: "Read", body: <Packs packs={d.packs.map(({ id, name, line, reads }) => ({ id, name, line, cards: reads.map(({ slug, title, hook }) => ({ slug, title, hook })) }))} /> },
    ...(d.patterns ? [{ id: "patterns", name: "Patterns", body: <><p className="lead">Six ways to connect models. Interviews ask for them by name.</p><Joins cards={d.packs.flatMap((p) => p.reads).filter((r) => d.patterns![r.slug]).map(({ slug, title, hook }) => ({ slug, title, hook, path: d.patterns![slug] }))} /></> }] : []),
    { id: "watch", name: "Watch", body: <Videos videos={d.videos} /> },
  ]} />],
  tools: [d.ask.tools, <Rooms key="t" rooms={[
    { id: "shelf", name: "Tools, by job", body: <Shelves shelves={d.shelves} /> },
    docsRoom(slug),
    { id: "debug", name: "Find the fault", body: <><p className="lead">Guess before you open the next clue.</p><Detective cases={d.cases} /></> },
    { id: "bot", name: "AI tools", body: <><p className="lead">One to learn with, one to write with, one to check with.</p><AiTools groups={aiTools} /></> },
    giveRoom(slug, "en", <RepoCards repos={d.repos} />),
  ]} />],
  build: [d.ask.build, <Rooms key="b" rooms={[
    { id: "think", name: "Think first", body: <><p className="lead">Five questions before any prompt.</p><ol className="think">{d.think.map(([q, h]) => <li key={q}><strong>{q}</strong><span>{h}</span></li>)}</ol></> },
    { id: "make", name: "Prompt it", body: <PromptLab blanks={blanksOf(d.make.blanks)} steps={stepsOf(d.make)} given={{ stack: d.make.stack }} /> },
    { id: "compete", name: "Compete", body: compete },
  ]} />],
  hired: ["Which one is you?", <div key="h"><p className="lead">Point at a card, or tap it, and it turns over. Years are typical, not a rule.</p><RoleCards roles={d.roles} /><AiWork slug={slug} /><h3 className="sub">Certificates worth having</h3>{certificates}</div>],
});

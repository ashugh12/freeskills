import { Away } from "@/components/Away";
import { Icon as Picture } from "@/components/Icon";
import type { ReactNode } from "react";
import { AiWork } from "@/components/AiWork";
import { BackendLab, Detective, FarAway, OtherLang, Shelves, Talks, Teacher, Videos } from "@/components/BackendParts";
import { AiTools, RepoCards } from "@/components/FrontendPage";
import { Joins, Packs, RoleCards, Rooms, Stack } from "@/components/FrontendParts";
import { docsRoom, giveRoom } from "@/components/Guide";
import { Interview } from "@/components/Interview";
import { Openings } from "@/components/Openings";
import { ServerRoom } from "@/components/ServerRoom";
import { joins, roles, think } from "@/content/backend/build";
import { SqlLab } from "@/components/SqlLab";
import { ladder } from "@/content/backend/practice";
import { packs } from "@/content/backend/ideas";
import { aiTools, cases, far, libs, repos, shelves, talks, videos } from "@/content/backend/tools";

const brief = ({ slug, title, hook }: { slug: string; title: string; hook: string }) => ({ slug, title, hook });

export const BackendHero = ({ area }: { area: ReactNode }) => (
  <>
    <header className="hero-back">
      <div><Picture slug="backend" big />{area}<h1>Backend engineer</h1><p className="lead">AI writes the code. You decide what must never go wrong, and find out why it did.</p></div>
      <Teacher />
    </header>
    <ServerRoom />
  </>
);
export { OtherLang };

export const backendBody = ({ compete, certificates }: { k?: unknown; compete: ReactNode; certificates: ReactNode }): Record<string, [string, ReactNode]> => ({
  ideas: ["Learn what does not change", <Rooms key="i" rooms={[
    { id: "read", name: "Read", body: <Packs packs={packs.map(({ id, name, line, reads }) => ({ id, name, line, cards: reads.map(brief) }))} /> },
    { id: "data", name: "Try SQL", body: <SqlLab /> },
    { id: "watch", name: "Watch", body: <Videos videos={videos} /> },
    { id: "talk", name: "How things talk", body: <Talks talks={talks} /> },
    { id: "far", name: "How long it takes", body: <FarAway far={far} /> },
  ]} />],
  tools: ["Few tools, well understood", <Rooms key="t" rooms={[
    { id: "shelf", name: "Every tool, by job", body: <Shelves shelves={shelves} /> },
    docsRoom("backend"),
    { id: "debug", name: "Find the fault", body: <><p className="lead">Five real kinds of trouble. Guess before you open the next clue.</p><Detective cases={cases} /></> },
    { id: "stack", name: "What stands on what", body: <><p className="lead">Tap a tool. What it needs lights up below it.</p><Stack libs={libs} start="fastapi" /></> },
    { id: "bot", name: "AI tools", body: <><p className="lead">One to learn with, one to write with, one to check with.</p><AiTools groups={aiTools} /></> },
    giveRoom("backend", "en", <RepoCards repos={repos} />),
  ]} />],
  build: ["Build one thing that survives", <Rooms key="b" rooms={[
    { id: "think", name: "Think first", body: <><p className="lead">Five questions before any prompt.</p><ol className="think">{think.map(([q, h]) => <li key={q}><strong>{q}</strong><span>{h}</span></li>)}</ol></> },
    { id: "path", name: "Small first", body: <><p className="lead">Four projects from roadmap.sh, free to read. Take the first one you cannot do yet.</p><ol className="ladder">{ladder.map((x) => <li key={x.url}><p className="ladder-days">{x.days}</p><h3><a href={x.url} target="_blank" rel="noopener noreferrer">{x.title}<Away url={x.url} /></a></h3><ul>{x.learn.map((l) => <li key={l}>{l}</li>)}</ul><p><b>Done when</b>{x.done}.</p></li>)}</ol><p className="fine">The days are our estimate at two hours a day.</p></> },
    { id: "make", name: "Prompt it", body: <BackendLab /> },
    { id: "join", name: "Join it", body: <><p className="lead">Every field needs a machine room.</p><Joins cards={joins.map((j) => ({ ...brief(j), path: j.path }))} /></> },
    { id: "compete", name: "Compete", body: compete },
  ]} />],
  hired: ["Turn it into work", <Rooms key="h" rooms={[
    { id: "hired", name: "Open jobs", body: <Openings skill="backend" word="backend" /> },
    { id: "interview", name: "Interview", body: <Interview /> },
    { id: "bot", name: "Teach AI", body: <AiWork slug="backend" /> },
    { id: "tree", name: "Which one is you?", body: <><p className="lead">Point at a card, or tap it, and it turns over. Years are typical, not a rule.</p><RoleCards roles={roles} /></> },
    { id: "ready", name: "Certificates", body: certificates },
  ]} />],
});

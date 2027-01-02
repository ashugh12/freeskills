import "@/app/styles/skill.css";
import type { Metadata } from "next";
import { CommandLine } from "@/components/AiSkillCard";
import { AiWork } from "@/components/AiWork";
import { Away } from "@/components/Away";
import { Videos } from "@/components/BackendParts";
import { Rooms } from "@/components/FrontendParts";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { formatDate } from "@/components/Lesson";
import { Openings } from "@/components/Openings";
import { PickMap } from "@/components/PickMap";
import { PathTop } from "@/components/PathTop";
import { readId } from "@/lib/read-id";
import { QuickPick } from "@/components/Quick";
import { Reader } from "@/components/Reader";
import { TakeSkill } from "@/components/TakeSkill";
import { Course, type Screen } from "@/components/Course";
import { WordCards } from "@/components/Words";
import { pickOf, picks } from "@/content/picks";
import { an, plain, short, Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";
import { firstOf } from "@/lib/first-words";
import { wordsOf } from "@/lib/words";

type Props = { params: Promise<{ pick: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => picks.map((p) => ({ pick: p.id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = pickOf((await params).pick)!, n = p.stages.flatMap((s) => s.reads).length;
  return { title: p.kind === "hot" ? `${p.who ?? p.name} roadmap, free` : `Learn ${plain(p.name)} free, step by step`, description: short(`${p.kind === "hot" ? `How to become ${an(p.who ?? p.name)}` : p.card} ${p.kind === "hot" ? "for free: " : ""}${n} steps with real tasks, ${wordsOf(p.id).length} keywords, checked sources, a project and open jobs.`), ...shareCard(`pick-${p.id}`), alternates: { canonical: `${site.url}/picks/${p.id}/` } };
}
const Fact = ({ f: [text, by, url] }: { f: [string, string, string] }) => <li><p>{text}</p>{url && <a href={url} target="_blank" rel="noopener noreferrer">{by}<Away url={url} /></a>}</li>;

export default async function PickPage({ params }: Props) {
  const p = pickOf((await params).pick)!, words = wordsOf(p.id), others = picks.filter((x) => x.id !== p.id);
  const id = (key: string) => `step/${p.id}/${key}`;
  const screens: Screen[] = [
    { id: id("words"), key: "words", title: "Keywords", ask: "Learn the words. Then everything is easier", hint: "Five at a time", body: <WordCards slug={p.id} words={words} /> },
    { id: id("why"), key: "why", title: "Why", ask: p.kind === "hot" ? "Is it worth your time?" : "Why so few people know it", body: <div className="hotmap-facts">
        <section aria-labelledby="pick-why"><h2 id="pick-why">{p.kind === "hot" ? "Why it is a hot pick" : "Why it is an underdog skill"}</h2><ul>{p.why.map((f) => <Fact key={f[0]} f={f} />)}</ul></section>
        <section aria-labelledby="pick-honest"><h2 id="pick-honest">The honest part</h2><ul>{p.honest.map((f) => <Fact key={f[0]} f={f} />)}</ul><p className="fine">Picked and checked {formatDate(p.picked)}.</p></section>
      </div>, more: <QuickPick p={p} first={p.stages[0].reads[0].links!.map(([t]) => t)} /> },
    { id: id("way"), key: "way", title: "The map", ask: "One stop a day", body: <PickMap id={p.id} last={p.make.title} stages={p.stages.map(({ id, name, line, reads }) => ({ id, name, line, stops: reads.map(({ slug, title, hook }) => ({ slug, title, hook })) }))} /> },
    ...(p.practice ? [{ id: id("practice"), key: "practice", title: "Practise", ask: p.practice.title, body: <div className="hotmap-do"><p>{p.practice.text}</p>
        <CommandLine text={p.practice.command} id={p.id} />
        {p.practice.skill && <><p className="hotmap-skill">{p.practice.skill.text}</p><CommandLine text={p.practice.skill.command} id={`${p.id}-skill`} /></>}
        <p className="hotmap-links"><a className="button" href={p.practice.url} target="_blank" rel="noopener noreferrer">Open the practice repo<span className="sr-only"> (opens in a new tab)</span></a> <Link className="button quiet" href={p.practice.more[1]}>{p.practice.more[0]}</Link></p>
      </div> }] : []),
    ...(p.videos ? [{ id: id("watch"), key: "watch", title: "Watch", ask: "Watch and learn", body: <div className="hotmap-watch"><p>Free public lessons, most of them from the people who make these tools. They play here, next to the page.</p><Videos videos={p.videos} /></div> }] : []),
    { id: id("make"), key: "make", title: "Make", ask: p.make.title, body: <div className="hotmap-make"><p className="lead">{p.make.text}</p><ol>{p.make.steps.map((x) => <li key={x}>{x}</li>)}</ol><p><b>Show this:</b> {p.make.show}</p></div> },
    { id: id("work"), key: "work", title: "Get paid", ask: "Turn it into work", body: <Rooms rooms={[
          ...(p.who === "AI trainer" ? [{ id: "paid", name: "Paid projects", body: <AiWork titles={/annotat|trainer|evaluat|benchmark|environment|label|trader|rater|rubric|terminal/i} /> }] : []),
          { id: "hired", name: "Open jobs", body: <><Openings skill={p.id} word={p.search} note={p.jobs} live={[`${p.search} intern`, p.search]} /><h3 className="sub">Try these titles too</h3><ul className="titles">{p.titles.map((t) => <li key={t}><a href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(t)}`} target="_blank" rel="noopener noreferrer">{t}<Away url="https://www.linkedin.com/" /></a></li>)}</ul></> },
          { id: "ready", name: "What they ask for", body: <ul className="asks">{p.asks.map((a) => <li key={a}>{a}</li>)}</ul> },
        ]} /> },
  ];
  return (
    <div className="hotmap wrap">
      <Trail to={[["Learn", "/learn/"], [p.name, `/picks/${p.id}/`]]} />
      <Course slug={p.id} words={words} screens={screens} top={<PathTop slug={p.id} first={firstOf(p.id).map((x) => [x.w, x.m])} crumbs={[["Learn", "/learn/"]]} icon={<Picture slug={p.id} />} title={p.name} lead={p.lead} make={p.make.title} time={`About ${p.days} days at two hours a day, our estimate`} need={p.id === "ai-system-design" ? "Basic code, and one small AI app that you built" : p.id === "forward-deployed-engineer" ? "Basic code, and the wish to talk to people" : "A laptop. No experience"} start={{ href: "#words", ids: p.stages.flatMap((x) => x.reads.map((r) => readId(r.slug))) , steps: screens.map((x) => ({ id: x.id, href: `#${x.key}` })) }} />}>
        <TakeSkill url={`${site.basePath}/skills/${p.id}.md`} name={p.name} words={words.length} what="the map, the tasks and the sources" />
        {others.map((other) => <p className="hotmap-other" key={other.id}><Link href={`/picks/${other.id}/`}><Picture slug={other.id} /><span><small>{other.kind === "hot" ? "Hot pick" : "Underdog skill"}</small><strong>{other.name}</strong>{other.card}</span></Link></p>)}
      </Course>
      <Reader skill={p.id} />
    </div>
  );
}

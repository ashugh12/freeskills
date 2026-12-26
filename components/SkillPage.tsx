import { Away } from "@/components/Away";
import Link from "@/components/Go";
import { SkillSteps, Today, Upcoming } from "@/components/SkillSteps";
import { cards } from "@/content/cards";
import { areas, stageId, stages, type Skill, type Src } from "@/content/skills";
import { notes, type Note } from "@/content/foundation-notes";
import { tile } from "@/lib/branch-tiles";
import { AiWork } from "@/components/AiWork";
import { BackendHero, backendBody, OtherLang } from "@/components/BackendPage";
import { bodyOf, DeepHero } from "@/components/DeepPage";
import { Icon as Picture } from "@/components/Icon";
import { deeps } from "@/content/deep";
import { deepBody, FrontendHero } from "@/components/FrontendPage";
import { TakeSkill } from "@/components/TakeSkill";
import { Words } from "@/components/Words";
import { site } from "@/lib/site";
import { wordsOf } from "@/lib/words";
import { Reader } from "@/components/Reader";

const Out = ({ url, children }: { url: string; children: React.ReactNode }) => <a href={url} target="_blank" rel="noopener noreferrer">{children}<Away url={url} /></a>;
const Sources = ({ list, numbered, take }: { list: Src[]; numbered?: boolean; take?: readonly Note[] }) => {
  const rows = list.map((r, i) => <li key={r.url + r.title}><h3><Out url={r.url}>{r.title}</Out></h3><p>{r.line}</p>{take && <div className="take"><p className="take-days"><b>{take[i].days}</b> {take[i].days === 1 ? "day" : "days"}</p><div><p><b>You must take</b></p><ul>{take[i].must.map((m) => <li key={m}>{m}</li>)}</ul>{take[i].skip && <p className="take-skip"><b>Leave for later.</b> {take[i].skip}</p>}</div></div>}{r.note && <p className="src-note">{r.note}</p>}<p className="src-by">{r.by}</p></li>);
  return numbered ? <ol className="srcs numbered">{rows}</ol> : <ul className="srcs">{rows}</ul>;
};

export function SkillPage({ k }: { k: Skill }) {
  const area = areas.find((a) => a.items.includes(k.slug))!;
  const search = (title: string) => `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(title)}`;
  const words = wordsOf(k.slug), take = notes[k.slug], days = take.reduce((n, t) => n + t.days, 0), back = k.slug === "backend", more = deeps[k.slug], deep = k.slug === "frontend" || back || !!more;
  const body: Record<(typeof stages)[number][0], [ask: string, body: React.ReactNode]> = {
    words: ["Learn the words. Then everything is easier", <Words key="w" slug={k.slug} words={words} />],
    foundations: [`Done in ${days} days, not months`, <div key="f"><p className="lead days">Two hours a day. Take only what is listed, then move on. You will learn the rest while you build.</p><Sources list={k.foundations} numbered take={take} />{back && <OtherLang />}<p className="fine">The days are our estimate for a beginner. Yours may differ.{deep && " AI can write the code for you, but you need this much to know when it is wrong."}</p></div>],
    ideas: ["Six ideas that explain most of it", <dl key="i" className="ideas">{k.ideas.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>],
    tools: ["The tools, and how they work", <ul key="t" className="kit">{k.tools.map((t) => <li key={t.name}><h3><Out url={t.url}>{t.name}</Out></h3><p>{t.use}</p><p className="kit-how"><b>How it works.</b> {t.how}</p></li>)}</ul>],
    build: ["Build one thing, then compete", <div key="b">
      <div className="make"><h3>{k.build.title}</h3><p>{k.build.text}</p>{k.ours && <Link href={k.ours.href}>{k.ours.title}</Link>}</div>
      <h3 className="sub">Test yourself against others</h3>
      <Sources list={[k.compete]} />
      <Upcoming cards={(k.hackathons ?? []).map((id) => cards.find((c) => c.id === id)!)} />
    </div>],
    hired: ["Get paid for it", <div key="h">
      <h3 className="sub">Search for these titles</h3>
      <ul className="titles">{k.jobs.titles.map((t) => <li key={t}><Out url={search(t)}>{t}</Out></li>)}</ul>
      <p className="fine">Each one opens a live LinkedIn search. Also look at <Out url="https://www.ycombinator.com/jobs/role/software-engineer">startup jobs on Y Combinator</Out> and the monthly <Out url="https://news.ycombinator.com/submitted?id=whoishiring">Who is hiring thread</Out>.</p>
      {k.jobs.more && <Sources list={k.jobs.more} />}
      <AiWork slug={k.slug} />
      <h3 className="sub">What job posts often ask for</h3>
      <ul className="asks">{k.jobs.ask.map((a) => <li key={a}>{a}</li>)}</ul>
      <h3 className="sub">Certificates worth having</h3>
      <Sources list={k.certificates} />
    </div>],
    grow: ["Get a little better every day", <div key="g">
      <Today slug={k.slug} tasks={k.daily} />
      <h3 className="sub">Add this skill next</h3>
      <ul className="nexts">{k.next.map(([slug, why]) => <li key={slug}><Link href={`/tech/${slug}/`}><Picture slug={slug} /><span><strong>{tile(slug).name}</strong>{why}</span></Link></li>)}</ul>
      <h3 className="sub">People to follow on X</h3>
      <ul className="folk">{k.people.map(([name, handle, why]) => <li key={handle}><Out url={`https://x.com/${handle}`}><i aria-hidden="true">{name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()}</i><span><strong>{name}</strong><span>{why}</span></span></Out></li>)}</ul>
      <p className="fine">Do not ask for a job in the first message. Reply to one post with something useful you tried.</p>
      <h3 className="sub">Newsletters to read</h3>
      <Sources list={k.letters} />
    </div>],
  };
  if (deep) Object.assign(body, (more ? (x: { compete: React.ReactNode; certificates: React.ReactNode }) => bodyOf({ slug: k.slug, d: more, ...x }) : back ? backendBody : (x: { compete: React.ReactNode; certificates: React.ReactNode }) => deepBody({ k, ...x }))({ compete: <><Sources list={[k.compete]} /><Upcoming cards={(k.hackathons ?? []).map((id) => cards.find((c) => c.id === id)!)} /></>, certificates: <Sources list={k.certificates} /> }));
  return (
    <div className="skill wrap">
      {deep ? <>{more ? <DeepHero slug={k.slug} name={k.name} d={more} area={<p><Link href={`/tech/#${area.id}`}>{area.name}</Link></p>} /> : back ? <BackendHero area={<p><Link href={`/tech/#${area.id}`}>{area.name}</Link></p>} /> : <FrontendHero area={<p><Link href={`/tech/#${area.id}`}>{area.name}</Link></p>} />}<Reader skill={k.slug} /></> : <header>
        <Picture slug={k.slug} big />
        <div>
          <p><Link href={`/tech/#${area.id}`}>{area.name}</Link></p>
          <h1>{k.name}</h1>
          <p className="lead">{k.line}</p>
          <p className="day"><b>A normal day.</b> {k.day}</p>
        </div>
      </header>}
      <TakeSkill url={`${site.basePath}/skills/${k.slug}.md`} name={k.name} words={words.length} />
      <SkillSteps stages={stages.map(([key, title]) => ({ key, title, id: stageId(k.slug, key), ask: body[key][0], body: body[key][1] }))} />
    </div>
  );
}

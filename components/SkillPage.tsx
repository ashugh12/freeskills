import "@/app/styles/skill.css";
import { T } from "@/lib/say";
import { Away } from "@/components/Away";
import Link from "@/components/Go";
import { Course, type Screen } from "@/components/Course";
import { Today, Upcoming } from "@/components/SkillSteps";
import { cards } from "@/content/cards";
import { areas, stageId, stages, type Skill, type Src } from "@/content/skills";
import { notes, type Note } from "@/content/foundation-notes";
import { tile } from "@/lib/branch-tiles";
import { AiWork } from "@/components/AiWork";
import { BackendPlay, backendBody, OtherLang } from "@/components/BackendPage";
import { bodyOf, DeepPlay } from "@/components/DeepPage";
import { Icon as Picture } from "@/components/Icon";
import { deeps } from "@/content/deep";
import { deepBody, FrontendPlay } from "@/components/FrontendPage";
import { TakeSkill } from "@/components/TakeSkill";
import { WordCards } from "@/components/Words";
import { site } from "@/lib/site";
import type { Lang } from "@/lib/lang";
import { translate } from "@/lib/translate";
import { wordsOf } from "@/lib/words";
import { firstOf } from "@/lib/first-words";
import { PathTop } from "@/components/PathTop";
import { Reader } from "@/components/Reader";

const Out = ({ url, children }: { url: string; children: React.ReactNode }) => <a href={url} target="_blank" rel="noopener noreferrer">{children}<Away url={url} /></a>;
const Sources = ({ list, numbered, take }: { list: Src[]; numbered?: boolean; take?: readonly Note[] }) => {
  const rows = list.map((r, i) => <li key={r.url + r.title}><h3><Out url={r.url}>{r.title}</Out></h3><p>{r.line}</p>{take && <div className="take"><p className="take-days"><b>{take[i].days}</b> <T>{take[i].days === 1 ? "day" : "days"}</T></p><div><p><b><T>You must take</T></b></p><ul>{take[i].must.map((m) => <li key={m}>{m}</li>)}</ul>{take[i].skip && <p className="take-skip"><b><T>Leave for later.</T></b> {take[i].skip}</p>}</div></div>}{r.note && <p className="src-note">{r.note}</p>}<p className="src-by">{r.by}</p></li>);
  return numbered ? <ol className="srcs numbered">{rows}</ol> : <ul className="srcs">{rows}</ul>;
};

/** The first step of these builds on Python. The others begin at zero. */
const python = new Set(["harness-engineer", "eval-engineer", "rl-engineer", "ai-inference", "ai-infra"]);

export function SkillPage({ k: given, lang = "en", quick }: { k: Skill; lang?: Lang; quick?: React.ReactNode }) {
  const k = translate(lang, given);
  const area = translate(lang, areas).find((a) => a.items.includes(k.slug))!;
  const search = (title: string) => `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(title)}`;
  const words = wordsOf(k.slug, lang), take = translate(lang, notes)[k.slug], days = take.reduce((n, t) => n + t.days, 0), back = k.slug === "backend", more = deeps[k.slug], deep = k.slug === "frontend" || back || !!more;
  const body: Record<(typeof stages)[number][0], [ask: string, body: React.ReactNode]> = {
    words: [translate(lang, "Learn the words. Then everything is easier"), <WordCards key="w" slug={k.slug} words={words} />],
    foundations: [translate(lang, "Done in {n} days, not months").replace("{n}", String(days)), <div key="f"><p className="lead days"><T>Two hours a day. Take only what is listed, then move on. You will learn the rest while you build.</T></p><Sources list={k.foundations} numbered take={take} />{back && <OtherLang />}<p className="fine"><T>The days are our estimate for a beginner. Yours may differ.</T>{deep && <>{" "}<T>AI can write the code for you, but you need this much to know when it is wrong.</T></>}</p></div>],
    ideas: ["Six ideas that explain most of it", <dl key="i" className="ideas">{k.ideas.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>],
    tools: ["The tools, and how they work", <ul key="t" className="kit">{k.tools.map((t) => <li key={t.name}><h3><Out url={t.url}>{t.name}</Out></h3><p>{t.use}</p><p className="kit-how"><b><T>How it works.</T></b> {t.how}</p></li>)}</ul>],
    build: ["Build one thing, then compete", <div key="b">
      <div className="make"><h3>{k.build.title}</h3><p>{k.build.text}</p>{k.ours && <Link href={k.ours.href}>{k.ours.title}</Link>}</div>
      <h3 className="sub"><T>Test yourself against others</T></h3>
      <Sources list={[k.compete]} />
      <Upcoming cards={(k.hackathons ?? []).map((id) => translate(lang, cards).find((c) => c.id === id)!)} />
    </div>],
    hired: ["Get paid for it", <div key="h">
      <h3 className="sub"><T>Search for these titles</T></h3>
      <ul className="titles">{k.jobs.titles.map((t) => <li key={t}><Out url={search(t)}>{t}</Out></li>)}</ul>
      <p className="fine"><T>Each one opens a live LinkedIn search. Also look at</T>{" "}<Out url="https://www.ycombinator.com/jobs/role/software-engineer"><T>startup jobs on Y Combinator</T></Out> {" "}<T>and the monthly</T>{" "}<Out url="https://news.ycombinator.com/submitted?id=whoishiring"><T>Who is hiring thread</T></Out>.</p>
      {k.jobs.more && <Sources list={k.jobs.more} />}
      <AiWork slug={k.slug} />
      <h3 className="sub"><T>What job posts often ask for</T></h3>
      <ul className="asks">{k.jobs.ask.map((a) => <li key={a}>{a}</li>)}</ul>
      <h3 className="sub"><T>Certificates worth having</T></h3>
      <Sources list={k.certificates} />
    </div>],
    grow: [translate(lang, "Get a little better every day"), <div key="g">
      <Today slug={k.slug} tasks={k.daily} />
      <h3 className="sub"><T>Add this skill next</T></h3>
      <ul className="nexts">{k.next.map(([slug, why]) => <li key={slug}><Link href={`/tech/${slug}/`}><Picture slug={slug} /><span><strong>{translate(lang, tile(slug).name)}</strong>{why}</span></Link></li>)}</ul>
      <h3 className="sub"><T>People to follow on X</T></h3>
      <ul className="folk">{k.people.map(([name, handle, why]) => <li key={handle}><Out url={`https://x.com/${handle}`}><i aria-hidden="true">{name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()}</i><span><strong>{name}</strong><span>{why}</span></span></Out></li>)}</ul>
      <p className="fine"><T>Do not ask for a job in the first message. Reply to one post with something useful you tried.</T></p>
      <h3 className="sub"><T>Newsletters to read</T></h3>
      <Sources list={k.letters} />
    </div>],
  };
  if (deep) Object.assign(body, (more ? (x: { compete: React.ReactNode; certificates: React.ReactNode }) => bodyOf({ slug: k.slug, d: more, ...x }) : back ? backendBody : (x: { compete: React.ReactNode; certificates: React.ReactNode }) => deepBody({ k, lang, ...x }))({ compete: <><Sources list={[k.compete]} /><Upcoming cards={(k.hackathons ?? []).map((id) => translate(lang, cards).find((c) => c.id === id)!)} /></>, certificates: <Sources list={k.certificates} /> }));
  const made = stages.map(([key, title]): Screen => ({ key, title: translate(lang, title), id: stageId(k.slug, key), ask: body[key][0], hint: key === "words" ? translate(lang, "Five at a time") : undefined, body: body[key][1] }));
  const play: Screen = { key: "play", title: translate(lang, "Play"), id: `step/${k.slug}/play`, ask: translate(lang, "Play with it"), hint: translate(lang, "Try it, and get quick answers"), body: null, lazy: deep ? more ? <DeepPlay d={more} /> : back ? <BackendPlay /> : <FrontendPlay lang={lang} /> : undefined, more: quick };
  const screens = deep || quick ? [made[0], play, ...made.slice(1)] : made;
  return (
    <div className="skill wrap">
      <Course slug={k.slug} words={words} screens={screens} top={<PathTop slug={k.slug} first={lang === "en" ? firstOf(k.slug).map((x) => [x.w, x.m]) : undefined} crumbs={[[translate(lang, "Skills"), "/tech/"], [area.name, `/tech/#${area.id}`]]} icon={<Picture slug={k.slug} />} title={translate(lang, k.name)} lead={more ? more.lead : k.slug === "backend" ? "AI writes the code. You decide what must never go wrong, and find out why it did." : k.slug === "frontend" ? <T>AI writes most of the code now. Your work is to understand people, know what good design is, and ask for it clearly.</T> : k.line}
        make={k.build.title} time={translate(lang, "About {n} days for the basics, at two hours a day. Then one project.").replace("{n}", String(days))} need={translate(lang, python.has(k.slug) ? "A laptop and basic Python" : "A laptop. No experience")} start={{ href: "#words", ids: stages.map(([key]) => stageId(k.slug, key)), steps: screens.map((x) => ({ id: x.id, href: `#${x.key}` })) }} />}>
        <TakeSkill url={`${site.basePath}/skills/${k.slug}.md`} name={k.name} words={words.length} />
      </Course>
      {deep && <Reader skill={k.slug} />}
    </div>
  );
}

import "@/app/styles/skill.css";
import { Away } from "@/components/Away";
import { AiWork } from "@/components/AiWork";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { PathTop } from "@/components/PathTop";
import { Reader } from "@/components/Reader";
import { Course, type Screen } from "@/components/Course";
import { Today } from "@/components/SkillSteps";
import { ReadWay } from "@/components/Subjects";
import { TakeSkill } from "@/components/TakeSkill";
import { Tutor } from "@/components/Tutor";
import { WordCards } from "@/components/Words";
import { packs } from "@/content/people/humanities";
import { subject, type Subject } from "@/content/people/subjects";
import { site } from "@/lib/site";
import { firstOf } from "@/lib/first-words";
import { studyWords } from "@/lib/study-words";

const Out = ({ url, children }: { url: string; children: React.ReactNode }) => <a href={url} target="_blank" rel="noopener noreferrer">{children}<Away url={url} /></a>;
const search = (title: string) => `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(title)}`;

/** One subject of the humanities, as a path of seven steps, like the skills in tech. */
export function SubjectPage({ s, quick }: { s: Subject; quick?: React.ReactNode }) {
  const pack = packs.find((p) => p.id === s.id)!, words = studyWords(s.id), days = s.base.reduce((n, b) => n + b[4], 0), slug = `hu-${s.id}`;
  const steps: [key: string, title: string, ask: string, line: string, body: React.ReactNode][] = [
    ["words", "Keywords", "Learn the words. Then everything is easier", "Know the words first.", <WordCards key="w" slug={slug} words={words} />],
    ["foundations", "Start", `A solid start in ${days} days`, "Days, not months.", <div key="f">
      <p className="lead days">Two hours a day. Take only what is listed, then move on.</p>
      <ol className="srcs numbered">{s.base.map(([title, by, line, url, n, must]) => <li key={url}><h3><Out url={url}>{title}</Out></h3><p>{line}</p><div className="take"><p className="take-days"><b>{n}</b> {n === 1 ? "day" : "days"}</p><div><p><b>You must take</b></p><ul>{must.split("; ").map((m) => <li key={m}>{m}</li>)}</ul></div></div><p className="src-by">{by}</p></li>)}</ol>
      <p className="fine">The days are our estimate for a beginner. Yours may differ.</p>
    </div>],
    ["ideas", "Lessons", "Four lessons, each with a prompt", "One today. Then rest.", <div key="i">
      <ReadWay cards={pack.reads.map(({ slug: r, title, hook }) => ({ slug: r, title, hook }))} />
      <h3 className="sub">Six ideas that explain most of it</h3>
      <dl className="ideas">{s.ideas.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
    </div>],
    ["tools", "Tools", "Free tools, and what AI adds", "Pick one. Skip the rest.", <ul key="t" className="kit">{s.tools.map(([name, use, how, url]) => <li key={name}><h3><Out url={url}>{name}</Out></h3><p>{use}</p><p className="kit-how"><b>With AI.</b> {how}</p></li>)}</ul>],
    ["build", "Make", "Make one thing you can show", "Small, and finished.", <div key="b" className="make"><h3>{s.make.title}</h3><p>{s.make.text}</p><ol className="make-steps">{s.make.steps.map((x) => <li key={x}>{x}</li>)}</ol></div>],
    ["hired", "Get paid", "Turn it into work", "Show what you made.", <div key="h">
      <AiWork slug={s.id} />
      <h3 className="sub">Ordinary jobs: search for these titles</h3>
      <ul className="titles">{s.titles.map((t) => <li key={t}><Out url={search(t)}>{t}</Out></li>)}</ul>
      <p className="fine">Each one opens a live LinkedIn search.</p>
      <h3 className="sub">What job posts often ask for</h3>
      <ul className="asks">{s.asks.map((a) => <li key={a}>{a}</li>)}</ul>
    </div>],
    ["grow", "Keep growing", "Get a little better every day", "Fifteen minutes. That is all.", <div key="g">
      <Today slug={slug} tasks={s.daily} />
      <h3 className="sub">Add this next</h3>
      <ul className="nexts">{s.next.map(([id, why]) => <li key={id}><Link href={`/fields/humanities/${id}/`}><Picture slug={id} /><span><strong>{subject(id)!.name}</strong>{why}</span></Link></li>)}</ul>
    </div>],
  ];
  const made = steps.map(([key, title, ask, , body]): Screen => ({ key, title, ask, hint: key === "words" ? "Five at a time" : undefined, body, id: `skill/${slug}/${key}` }));
  const screens: Screen[] = [made[0], { key: "play", title: "Play", id: `step/${slug}/play`, ask: "Play with it", hint: "Try it, and get quick answers", body: <><Tutor t={s.tutor} /><p className="day"><b>A normal day.</b> {s.day}</p></>, more: quick }, ...made.slice(1)];
  return (
    <div className="skill wrap">
      <Course slug={slug} words={words} screens={screens} top={<PathTop slug={slug} first={firstOf(slug).map((x) => [x.w, x.m])} crumbs={[["Humanities", "/fields/humanities/"]]} icon={<Picture slug={s.id} />} title={s.name} lead={s.lead} make={s.make.title} time={`About ${days} days to begin, at two hours a day. Each lesson takes one sitting.`} need="Any free AI chat. No experience" start={{ href: "#words", ids: steps.map(([key]) => `skill/${slug}/${key}`), steps: screens.map((x) => ({ id: x.id, href: `#${x.key}` })) }} />}>
        <TakeSkill url={`${site.basePath}/skills/${slug}.md`} name={s.name} words={words.length} what="the path, the lessons and the prompts" />
      </Course>
      <Reader skill="humanities" />
    </div>
  );
}

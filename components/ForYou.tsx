"use client";
import { useSay } from "@/lib/say";
import { Mini } from "@/components/Mini";
import { useEffect, useMemo, useRef, useState } from "react";
import { Qube } from "@/components/Qube";
import Link from "@/components/Go";
import { Buddies } from "@/components/Buddies";
import { Icon as Picture } from "@/components/Icon";
import { Toy } from "@/components/Toy";
import { PlanBoard, planId } from "@/components/PlanBoard";
import { SkillPick, type Pick } from "@/components/SkillPick";
import { countEvent } from "@/lib/count";
import { useDone } from "@/lib/progress";
import { enter } from "@/lib/turn";
import { fits, plan, questionsFor, type Answers, type Ask, type Card } from "@/content/plan";

const KEY = "freeskills-you";
type Q = { ask: string; options: [value: string | number, label: string, more?: string][] };
const questions: Record<Ask, Q> = {
  goal: { ask: "What do you want first?", options: [["build", "Build a project", "Something you can show"], ["proof", "Get hired", "An internship or a first job"], ["work", "Do my work better", "Use AI well, every day"], ["earn", "Find contract work", "Paid by the hour, from your field"], ["customer", "Find my first customer", "Test an idea with real people"]] },
  field: { ask: "What do you know best?", options: [["tech", "Tech and science", "Code, data, civil, mechanical, electrical"], ["business", "Business", "Finance, sales, marketing, HR"], ["humanities", "Humanities", "Psychology, history, languages, teaching, arts"], ["law", "Law", "Contracts, compliance, policy"], ["medicine", "Medicine", "Doctors, nurses, pharmacy"]] },
  code: { ask: "Do you code?", options: [["yes", "Yes", "Even a little Python counts"], ["no", "No", "You do not need it here"]] },
  hours: { ask: "How much time do you have?", options: [[1, "An hour a week"], [3, "Three hours a week"], [6, "Six hours or more"]] },
};
const words: Record<string, string> = { tech: "Tech and science", business: "Business", humanities: "Humanities", law: "Law", medicine: "Medicine", yes: "I code", no: "I do not code", work: "Do my work better", build: "Build a project", proof: "Get hired", earn: "Find contract work", customer: "Find my first customer", 1: "1 hour a week", 3: "3 hours a week", 6: "6 hours or more" };
const faces: Record<string, string> = { tech: "software", business: "business", humanities: "humanities", law: "law", medicine: "medicine", yes: "software", no: "fluent", work: "trust", build: "path", proof: "certificate", earn: "role", customer: "business", 1: "today", 3: "today", 6: "today" };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

export type Hot = { id: string; name: string; card: string; hot: boolean };
/** One skill that many people want today, and one that few people know. */
const HotPicks = ({ picks }: { picks: Hot[] }) => {
  const say = useSay();
  return <nav className="hot" aria-label={say("Picked for today")}>{picks.map((p) => <Link key={p.id} href={`/picks/${p.id}/`} data-hot={p.hot}><Picture slug={p.id} /><span><small>{say(p.hot ? "Today's hot pick" : "Underdog skill")}</small><strong>{p.name}</strong><span>{p.card}</span></span></Link>)}</nav>;
};

/** Two ways in, side by side: look around alone, or answer a few questions. */
const Doors = ({ onHelp }: { onHelp: () => void }) => {
  const say = useSay();
  return (
    <div className="doors-two">
      <section aria-labelledby="browse"><h2 id="browse"><Link href="/explore/">{say("Browse learning paths")}</Link></h2><p>{say("See everything, sorted by subject.")}</p>
        <p className="doors-quick">{([["Tech skills", "/tech/"], ["AI without code", "/roles/everyday-ai/"], ["Interview basics", "/basics/"], ["My field", "/explore/field/"], ["How AI works", "/foundations/"]] as const).map(([name, href]) => <Link key={href} href={href}>{say(name)}</Link>)}</p></section>
      <section aria-labelledby="help" data-main><span className="doors-face"><Qube size={92} mood="happy" /></span><h2 id="help">{say("Help me choose")}</h2><p>{say("At most four short questions. Then one first step that fits your time.")}</p><button type="button" className="button" onClick={onHelp}>{say("Ask me")}</button></section>
    </div>
  );
};

/** -1 is the two doors, then one screen for each question, then the plan. */
export function ForYou({ cards, doors, subjects, dailies, picks }: { picks: Hot[]; cards: Card[]; doors: Pick[]; subjects: { id: string; name: string; line: string }[]; dailies: Record<string, readonly string[]> }) {
  const say = useSay();
  const [answers, setAnswers] = useState<Answers>({}), [at, setAt] = useState(-1);
  const [now, setNow] = useState(""), [skill, setSkill] = useState("");
  const [cheer, setCheer] = useState(0), finished = useDone();
  const head = useRef<HTMLHeadingElement>(null), start = useRef(-1), latest = useRef<Answers>({}), moved = useRef(false);
  const open = useMemo(() => cards.filter((x) => !x.until || !now || x.until >= now), [cards, now]);
  const { asked, full } = useMemo(() => questionsFor(open, answers), [open, answers]);
  const ready = at >= asked.length, made = useMemo(() => plan(open, full), [open, full]), chosen = made.cards;
  // Later answers are kept when somebody goes back, but they do not count until that question is reached again.
  const left = useMemo(() => open.filter((x) => fits(x, Object.fromEntries(asked.slice(0, Math.max(0, at)).map((q) => [q, answers[q]])) as Answers)).length, [open, asked, answers, at]);

  useEffect(() => {
    const whole = (a: Answers) => { const { asked, full } = questionsFor(cards, a); return asked.every((q) => full[q] !== undefined) ? asked.length : -1; };
    const saved = (store: Storage) => { try { const a = JSON.parse(store.getItem(KEY) ?? "null"); return a && typeof a === "object" ? (a as Answers) : null; } catch { return null; } };
    const t = setTimeout(() => {
      setNow(today());
      // The skill they worked on last decides the small task of the day.
      try { const done: string[] = JSON.parse(localStorage.getItem("freeskills-path-v1") ?? "[]"); setSkill(done.filter((x) => x.startsWith("skill/")).at(-1)?.split("/")[1] ?? ""); } catch {}
      const h = location.hash, q = /^#q([1-4])$/.exec(h), kept = saved(localStorage), half = saved(sessionStorage);
      if (kept && whole(kept) > 0) { start.current = whole(kept); if (!q) { setAnswers(kept); latest.current = kept; setAt(start.current); return; } }
      // A link to a question, or Back in the middle of them: the answers so far are still here.
      if (q) { const a = half ?? kept ?? {}, n = Number(q[1]) - 1, list = questionsFor(cards, a), reach = list.asked.findIndex((x) => a[x] === undefined); setAnswers(a); latest.current = a; setAt(Math.min(n, reach < 0 ? list.asked.length - 1 : reach)); }
    }, 0);
    const back = () => {
      const h = location.hash, list = questionsFor(cards, latest.current).asked, want = h === "#plan" ? 9 : /^#q[1-4]$/.test(h) ? Number(h[2]) - 1 : h ? null : start.current;
      if (want === null) return;
      const reach = list.findIndex((q) => latest.current[q] === undefined);
      moved.current = true; setAt(want > 3 ? (reach < 0 ? list.length : reach) : Math.min(want, reach < 0 ? list.length : reach));
    };
    addEventListener("popstate", back);
    return () => { clearTimeout(t); removeEventListener("popstate", back); };
  }, [cards]);
  useEffect(() => { if (moved.current) head.current?.focus({ preventScroll: true }); }, [at]);

  const choose = (q: Ask, value: string | number) => {
    const next = { ...answers, [q]: value } as Answers, list = questionsFor(open, next);
    moved.current = true; setAnswers(next); latest.current = next;
    try { sessionStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    setAt(at + 1); scrollTo({ top: 0 });
    if (at + 1 < list.asked.length) { enter(`q${at + 2}`, `q${at + 1}`); return; }
    enter("plan", `q${at + 1}`); countEvent(`plan/${next.goal}`); start.current = list.asked.length;
    try { localStorage.setItem(KEY, JSON.stringify(list.full)); } catch {}
  };
  const again = () => { moved.current = true; enter("q1", ready ? "plan" : undefined); setAt(0); scrollTo({ top: 0 }); };

  if (at < 0) return (
    <section className="you doors-page wrap" aria-labelledby="you">
      <h1 id="you" ref={head} tabIndex={-1}>{say("Find what to learn next")}</h1>
      <Doors onHelp={again} />
      <HotPicks picks={picks} />
    </section>
  );
  if (ready) {
    // Without a skill in progress, everybody gets a small task that needs no setup.
    const count = chosen.filter((c) => finished.includes(planId(c.id))).length;
    const slug = skill in dailies ? skill : full.field && full.goal !== "customer" && full.field in dailies ? full.field : "everyone";
    // One clear start comes first, then the skills, then everything else.
    const mine = full.goal !== "customer" && full.field === "tech" && (
      <section className="your-branch" aria-labelledby="your-branch">
        <h2 id="your-branch">{say("Pick one skill to get good at")}</h2>
        <p>{say("Start with the area. Then choose one skill and take it step by step.")}</p>
        <SkillPick areas={doors} />
      </section>
    );
    const study = full.goal !== "customer" && full.field === "humanities" && (
      <section className="your-branch" aria-labelledby="your-branch">
        <h2 id="your-branch">{say("What do you study?")}</h2>
        <p>{say("Pick a subject. Each has four short lessons, with prompts to copy and free sources.")}</p>
        <ul className="subjects">{subjects.map((s, i) => <li key={s.id}><Link href={i ? `/fields/humanities/${s.id}/` : "/fields/humanities/#fluent"}><Picture slug={s.id} /><strong>{say(s.name)}</strong><span>{say(s.line)}</span>{!i && <Toy id="talk" />}</Link></li>)}</ul>
      </section>
    );
    return (
      <>
        <section className="you" aria-labelledby="you"><div className="wrap">
          <header className="you-head">
            <h1 id="you" ref={head} tabIndex={-1}>{say("Your plan")}</h1>
            <p className="you-tags">{asked.map((q) => <span key={q}>{say(words[String(full[q])])}</span>)}<Mini icon="edit" onClick={again}>{say("Change answers")}</Mini></p>
          </header>
          <PlanBoard between={<>{mine}{study}</>} cards={chosen} first={made.first} needs={made.needs} weeks={made.weeks} hours={full.hours} daily={{ slug, tasks: dailies[slug] }} onDone={() => setCheer((n) => n + 1)} />
          <div className="you-stage"><Buddies cheer={cheer} solid=".you-count" cast={[{ look: "mascot", at: 0.14, size: 58, color: 0xa89de0 }, { look: "mascot", at: 0.86, size: 46, color: 0xd9d2f4 }, { look: "box", at: 0.45, size: 21, color: 0x17171b }, { look: "ball", at: 0.56, size: 19, color: 0xffffff }]} />
            <div><p className="you-count" role="status"><span aria-hidden="true">{chosen.map((c, i) => <i key={c.id} className={i < count ? "on" : ""} />)}</span>{count ? say("{n} of {all} done", { n: count, all: chosen.length }) : say("Finish one thing first")}</p></div></div>
          <HotPicks picks={picks} />
          <Link className="you-ai" href="/ai-skills/"><Picture slug="teaching" /><span><strong>{say("Learn this inside your AI")}</strong><span>{say("Download a skill, and your AI becomes the teacher.")}</span></span><b>{say("Open the skill library")}</b></Link>
          <div className="you-more">
            <p>{say("{n} chosen from {all}. Your ticks stay in this browser.", { n: chosen.length, all: open.length })}</p>
            <Link className="button" href="/explore/">{say("Browse learning paths")}</Link>
          </div>
        </div></section>
      </>
    );
  }
  const id = asked[at], q = questions[id];
  return (
    <section className="ask" aria-labelledby="ask">
      <div className="ask-card">
        <div className="ask-top">
          <h1 id="ask">{say("Find what to learn next")}</h1>
          <p className="ask-steps"><span>{say("Question {n} of {all}", { n: at + 1, all: asked.length })}</span><span aria-hidden="true">{asked.map((x, i) => <i key={x} className={i <= at ? "on" : ""} />)}</span></p>
        </div>
        <h2 ref={head} tabIndex={-1} key={id}>{say(q.ask)}</h2>
        <div className="ask-options" data-many={q.options.length > 3}>
          {q.options.map(([value, label, more]) => (
            <button key={value} type="button" aria-pressed={answers[id] === value} onClick={() => choose(id, value)}><Picture slug={faces[String(value)]} /><strong>{say(label)}</strong>{more && <span>{say(more)}</span>}</button>
          ))}
        </div>
        <p className="ask-foot"><button type="button" className="mini" onClick={() => history.length > 1 && location.hash ? history.back() : setAt(at - 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.500 5l-7 7 7 7" /></svg><span>{at ? say("Back to the last question") : say("Back")}</span></button><span role="status">{say(at ? "{n} still fit you" : "{n} things to explore", { n: left })}</span><Link href="/explore/">{say("Browse instead")}</Link></p>
      </div>
    </section>
  );
}

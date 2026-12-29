"use client";
import { useSay } from "@/lib/say";
import { Mini } from "@/components/Mini";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { MiniCard } from "@/components/LearnCard";
import Link from "@/components/Go";
import { Buddies } from "@/components/Buddies";
import { Icon as Picture } from "@/components/Icon";
import { Toy } from "@/components/Toy";
import { PlanBoard, planId } from "@/components/PlanBoard";
import { SkillPick, type Pick } from "@/components/SkillPick";
import { countEvent } from "@/lib/count";
import { useDone } from "@/lib/progress";
import { enter } from "@/lib/turn";
import { fits, plan, type Answers, type Card } from "@/content/cards";

const KEY = "freeskills-you";
type Q = { id: keyof Answers; ask: string; options: [value: string | number, label: string, more?: string][] };
const questions: Q[] = [
  { id: "field", ask: "What do you know best?", options: [["tech", "Tech and science", "Code, data, civil, mechanical, electrical"], ["business", "Business", "Finance, sales, marketing, HR"], ["humanities", "Humanities", "Psychology, history, languages, teaching, arts"], ["law", "Law", "Contracts, compliance, policy"], ["medicine", "Medicine", "Doctors, nurses, pharmacy"]] },
  { id: "code", ask: "Do you code?", options: [["yes", "Yes", "Even a little Python counts"], ["no", "No", "You do not need it here"]] },
  { id: "goal", ask: "What do you want first?", options: [["work", "Do my work better"], ["build", "Build something"], ["proof", "Prove my skill", "Certificates and public work"], ["earn", "Get paid"]] },
  { id: "hours", ask: "How much time do you have?", options: [[1, "An hour a week"], [3, "Three hours a week"], [6, "Six hours or more"]] },
];
const words: Record<string, string> = { tech: "Tech and science", business: "Business", humanities: "Humanities", law: "Law", medicine: "Medicine", yes: "I code", no: "I do not code", work: "Do my work better", build: "Build something", proof: "Prove my skill", earn: "Get paid", 1: "1 hour a week", 3: "3 hours a week", 6: "6 hours or more" };
const faces: Record<string, string> = { tech: "software", business: "business", humanities: "humanities", law: "law", medicine: "medicine", yes: "software", no: "fluent", work: "trust", build: "path", proof: "certificate", earn: "role", 1: "today", 3: "today", 6: "today" };
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

export type Hot = { id: string; name: string; card: string; hot: boolean };
/** One skill that many people want today, and one that few people know. */
const HotPicks = ({ picks }: { picks: Hot[] }) => {
  const say = useSay();
  return <nav className="hot" aria-label={say("Picked for today")}>{picks.map((p) => <Link key={p.id} href={`/picks/${p.id}/`} data-hot={p.hot}><Picture slug={p.id} /><span><small>{say(p.hot ? "Today's hot pick" : "Underdog skill")}</small><strong>{p.name}</strong><span>{p.card}</span></span></Link>)}</nav>;
};

export function ForYou({ cards, doors, subjects, dailies, picks }: { picks: Hot[]; cards: Card[]; doors: Pick[]; subjects: { id: string; name: string; line: string }[]; dailies: Record<string, readonly string[]> }) {
  const say = useSay();
  const [answers, setAnswers] = useState<Answers>({});
  const [at, setAt] = useState(0);
  const [now, setNow] = useState(""), [skill, setSkill] = useState("");
  const [cheer, setCheer] = useState(0), finished = useDone();
  const wall = useRef<HTMLDivElement>(null), board = useRef<HTMLDivElement>(null), head = useRef<HTMLHeadingElement>(null);
  const start = useRef(0), latest = useRef<Answers>({});
  const from = useRef<Map<string, DOMRect> | null>(null), moved = useRef(false);
  const open = useMemo(() => cards.filter((x) => !x.until || !now || x.until >= now), [cards, now]);
  const ready = at >= questions.length;
  const chosen = useMemo(() => (ready ? plan(open, answers) : []), [ready, open, answers]);
  // Later answers are kept when somebody goes back, but they do not count until that question is reached again.
  const so = useMemo(() => Object.fromEntries(questions.slice(0, at).map((x) => [x.id, answers[x.id]])) as Answers, [answers, at]);
  const left = open.filter((x) => fits(x, so)).length;

  useEffect(() => {
    const t = setTimeout(() => {
      setNow(today());
      // The skill they worked on last decides the small task of the day.
      try { const done: string[] = JSON.parse(localStorage.getItem("freeskills-path-v1") ?? "[]"); setSkill(done.filter((x) => x.startsWith("skill/")).at(-1)?.split("/")[1] ?? ""); } catch {}
      try { const a = JSON.parse(localStorage.getItem(KEY) ?? "null"); if (a && questions.every((q) => q.options.some(([v]) => v === a[q.id]))) { setAnswers(a); latest.current = a; start.current = questions.length; setAt(/^#q[1-4]$/.test(location.hash) ? Number(location.hash[2]) - 1 : questions.length); } } catch {}
      // Back in the middle of the questions: the answers so far are still here.
      try { const a = JSON.parse(sessionStorage.getItem(KEY) ?? "null"), n = Number(/^#q([2-4])$/.exec(location.hash)?.[1] ?? 0) - 1; if (a && n > 0 && questions.slice(0, n).every((q) => q.options.some(([v]) => v === a[q.id]))) { setAnswers(a); latest.current = a; setAt(n); } } catch {}
    }, 0);
    const back = () => {
      const h = location.hash, want = h === "#plan" ? questions.length : /^#q[1-4]$/.test(h) ? Number(h[2]) - 1 : h ? -1 : start.current;
      if (want < 0) return;
      const open = questions.findIndex((q) => latest.current[q.id] === undefined);
      moved.current = true; setAt(open < 0 ? want : Math.min(want, open));
    };
    addEventListener("popstate", back);
    return () => { clearTimeout(t); removeEventListener("popstate", back); };
  }, []);
  useEffect(() => { if (moved.current) head.current?.focus({ preventScroll: true }); }, [at]);

  // Deal the plan: every card travels from its place on the wall to its place on the page.
  useLayoutEffect(() => {
    const start = from.current;
    if (!ready || !start || !board.current) return;
    from.current = null;
    [...board.current.querySelectorAll<HTMLElement>("[data-card]")].forEach((el, i) => {
      const b = el.getBoundingClientRect(), a = start.get(el.dataset.card!), x = a ? a.left + a.width / 2 - b.left - b.width / 2 : 0, y = a ? a.top + a.height / 2 - b.top - b.height / 2 : 500;
      el.animate([
        { transform: `translate(${x}px, ${y}px) rotate(${i % 2 ? 24 : -20}deg) scale(${a ? Math.min(1, a.width / b.width) : 0.5})`, opacity: a ? 1 : 0 },
        { transform: `translate(${x * 0.2}px, ${y * 0.2 - 46}px) rotate(${i % 2 ? -4 : 4}deg) scale(1.04)`, opacity: 1, offset: 0.62 },
        { transform: "none", opacity: 1 },
      ], { duration: 820, delay: i * 75, easing: "cubic-bezier(.3, .7, .2, 1)", fill: "backwards" });
    });
  }, [ready, chosen]);

  const choose = (q: Q, value: string | number) => {
    const next = { ...answers, [q.id]: value } as Answers;
    moved.current = true; setAnswers(next); latest.current = next;
    try { sessionStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    if (at < questions.length - 1) { enter(`q${at + 2}`, `q${at + 1}`); setAt(at + 1); return; }
    enter("plan", `q${at + 1}`); countEvent(`plan/${next.field}`);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    const deal = () => {
      if (!wall.current) return; // a second fast tap: the plan is there already
      if (!calm()) from.current = new Map([...wall.current!.querySelectorAll<HTMLElement>("[data-mini]")].map((el) => [el.dataset.mini!, el.getBoundingClientRect()]));
      setAt(questions.length); scrollTo({ top: 0 });
    };
    if (calm()) deal(); else setTimeout(deal, 520); // let the last cards fall first
  };
  const again = () => { moved.current = true; enter("q1", "plan"); setAt(0); scrollTo({ top: 0 }); };
  const asked = ready ? undefined : questions[at], given = asked && answers[asked.id], first = chosen.find((c) => !finished.includes(planId(c.id)) && c.href.startsWith("/"));

  if (ready) {
    // Without a skill in progress, everybody gets a small task that needs no setup.
    const count = chosen.filter((c) => finished.includes(planId(c.id))).length;
    const slug = skill in dailies ? skill : answers.field && answers.field in dailies ? answers.field : "everyone";
    // One clear start comes first, then the skills, then everything else.
    const mine = answers.field === "tech" && (
      <section className="your-branch" aria-labelledby="your-branch">
        <h2 id="your-branch">{say("Pick one skill to get good at")}</h2>
        <p>{say("Start with the area. Then choose one skill and take it step by step.")}</p>
        <SkillPick areas={doors} />
      </section>
    );
    const study = answers.field === "humanities" && (
      <section className="your-branch" aria-labelledby="your-branch">
        <h2 id="your-branch">{say("What do you study?")}</h2>
        <p>{say("Pick a subject. Each has four short lessons, with prompts to copy and free sources.")}</p>
        <ul className="subjects">{subjects.map((s, i) => <li key={s.id}><Link href={i ? `/fields/humanities/${s.id}/` : "/fields/humanities/#fluent"}><Picture slug={s.id} /><strong>{say(s.name)}</strong><span>{say(s.line)}</span>{!i && <Toy id="talk" />}</Link></li>)}</ul>
      </section>
    );
    return (
      <>
        <section className="you" aria-labelledby="you"><div className="wrap">
          <header className="you-top">
          <div className="you-stage"><Buddies cheer={cheer} solid="h1" cast={[{ look: "mascot", at: 0.14, size: 58, color: 0xa89de0 }, { look: "mascot", at: 0.86, size: 46, color: 0xd9d2f4 }, { look: "box", at: 0.45, size: 21, color: 0x17171b }, { look: "ball", at: 0.56, size: 19, color: 0xffffff }, { look: "box", at: 0.73, size: 15, color: 0xa89de0 }]} />
          <div><h1 id="you" ref={head} tabIndex={-1}>{say("Your plan")}</h1>
          <p className="you-count" role="status"><span aria-hidden="true">{chosen.map((c, i) => <i key={c.id} className={i < count ? "on" : ""} />)}</span>{count ? say("{n} of {all} done", { n: count, all: chosen.length }) : say("Finish one thing first")}</p></div>
          </div>
          <p className="you-tags">{questions.map((q) => <span key={q.id}>{say(words[String(answers[q.id])])}</span>)}<Mini icon="edit" only onClick={again}>{say("Change answers")}</Mini></p>
          </header>
          <PlanBoard between={<>{mine}{study}</>} ref={board} cards={chosen} daily={{ slug, tasks: dailies[slug] }} onDone={() => setCheer((n) => n + 1)} />
          <HotPicks picks={picks} />
          <Link className="you-ai" href="/ai-skills/"><Picture slug="teaching" /><span><strong>{say("Learn this inside your AI")}</strong><span>{say("Download a skill, and your AI becomes the teacher.")}</span></span><b>{say("Open the skill library")}</b></Link>
          <div className="you-more">
            <p>{say("{n} chosen from {all}. Your ticks stay in this browser.", { n: chosen.length, all: open.length })}</p>
            <Link className="button" href="/explore/">{say("Look for something else")}</Link>
          </div>
        </div></section>
      </>
    );
  }
  const q = questions[at];
  return (
    <>
      <section className="ask" aria-labelledby="ask">
        <div className="wall" aria-hidden="true">
          <div ref={wall}>{open.map((x, i) => (
            <div key={x.id} data-mini={x.id} data-kind={x.kind} data-out={!fits(x, so)} style={{ "--d": `${(i * 37) % 260}ms`, "--r": `${((i * 53) % 9) - 4}deg` } as CSSProperties}><MiniCard card={x} /></div>
          ))}</div>
        </div>
        <div className="ask-card">
          <div className="ask-top">
            <h1 id="ask">{say("Find what to learn next")}</h1>
            <span className="ask-steps" role="img" aria-label={say("Question {n} of {all}", { n: at + 1, all: questions.length })}>{questions.map((x, i) => <i key={x.id} className={i <= at ? "on" : ""} />)}</span>
          </div>
          <h2 ref={head} tabIndex={-1} key={q.id}>{say(q.ask)}</h2>
          <div className="ask-options" key={`${q.id}-options`} data-many={q.options.length > 3}>
            {q.options.map(([value, label, more], i) => (
              <button key={value} type="button" aria-pressed={answers[q.id] === value} style={{ "--i": i } as CSSProperties} onClick={() => choose(q, value)}><Picture slug={faces[String(value)]} /><strong>{say(label)}</strong>{more && <span>{say(more)}</span>}</button>
            ))}
          </div>
          <p className="ask-foot"><span role="status">{say(at ? "{n} still fit you" : "{n} things to explore", { n: left })}</span><Link href="/explore/">{say("I know what I want")}</Link></p>
        </div>
        <HotPicks picks={picks} />
      </section>
    </>
  );
}

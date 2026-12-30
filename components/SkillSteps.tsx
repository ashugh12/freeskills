"use client";
import { useSay } from "@/lib/say";
import { Mini } from "@/components/Mini";
import { Icon as Picture } from "@/components/Icon";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Burst } from "@/components/Burst";
import { Qube } from "@/components/Qube";
import { Row } from "@/components/Row";
import { LearnCard } from "@/components/LearnCard";
import type { Card } from "@/content/plan";
import { countEvent } from "@/lib/count";
import { toggleDone, useDone } from "@/lib/progress";
import { enter } from "@/lib/turn";

type Stage = { id: string; key: string; title: string; ask: string; body: ReactNode; /** What the cube says, when it differs. */ line?: string };
const signs: Record<string, string> = {
  words: "M5 26L12 7l7 19M7.500 19.500h9M21 7h7l-7 9h7M21 26h7",
  foundations: "M3 20h12v8H3zM17 20h12v8H17zM10 10h12v8H10z", ideas: "M11 24h10M12 28h8M10 19a9 9 0 1 1 12 0c-1 1-1 2-1 5H11c0-3 0-4-1-5z", tools: "M20 4a7 7 0 0 0-6 10L4 24l4 4 10-10a7 7 0 0 0 10-6l-4 3-4-1-1-4z",
  build: "M4 28h24M7 28V12h8v16M15 28V4h10v24M19 9h2M19 14h2M19 19h2", hired: "M4 11h24v16H4zM11 11V6h10v5M4 18h24", grow: "M16 29V13M16 19c-8 0-11-5-11-11 8 0 11 5 11 11zM16 14c0-6 4-9 11-9 0 7-4 9-11 9",
};
const says: Record<string, string> = { words: "Know the words first.", foundations: "Days, not months.", ideas: "Read three. Then rest.", tools: "Pick one. Skip the rest.", build: "Make it yours.", hired: "Turn the cards.", grow: "Fifteen minutes. That is all." };
const Sign = ({ id }: { id: string }) => <svg className="ico" viewBox="0 0 32 32" aria-hidden="true"><path d={signs[id]} /></svg>;

/** A path with our cube on it. What is done stays small, the next stop is visible, the rest are only dots. */
export function SkillSteps({ stages }: { stages: Stage[] }) {
  const say = useSay();
  const done = useDone();
  const [at, setAt] = useState(0), [hop, setHop] = useState(false);
  const top = useRef<HTMLDivElement>(null), panel = useRef<HTMLDivElement>(null), start = useRef(0);
  useEffect(() => {
    const t = setTimeout(() => {
      const wanted = stages.findIndex((s) => s.key === location.hash.slice(1));
      let saved: string[] = [];
      try { saved = JSON.parse(localStorage.getItem("freeskills-path-v1") ?? "[]"); } catch {}
      const open = stages.findIndex((s) => !saved.includes(s.id));
      start.current = wanted >= 0 ? wanted : Math.max(0, open); setAt(start.current);
    }, 0);
    const back = () => { const h = location.hash.slice(1), i = stages.findIndex((s) => s.key === h); if (i >= 0 || !h) setAt(i >= 0 ? i : start.current); };
    addEventListener("popstate", back);
    return () => { clearTimeout(t); removeEventListener("popstate", back); };
  }, [stages]);
  const go = (i: number, show = false) => {
    if (i === at) return;
    setAt(i); enter(stages[i].key, stages[at].key);
    setTimeout(() => { panel.current?.querySelectorAll<HTMLElement>("[data-ask]")[i]?.focus({ preventScroll: true }); if (show || top.current!.getBoundingClientRect().top < 0) top.current!.scrollIntoView(); }, 0);
  };
  const s = stages[at], is = done.includes(s.id), next = stages[at + 1], all = stages.every((x) => done.includes(x.id));
  const finish = () => {
    if (hop) return;
    if (!is) { toggleDone(s.id); countEvent(`done/${s.id.replace("skill/", "")}`); }
    setHop(true);
    setTimeout(() => { setHop(false); if (next) go(at + 1); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 620);
  };
  return (
    <div className="steps" id="steps" ref={top}>
      <nav aria-label={say("Steps")}><ol className="walk">{stages.map((x, i) => {
        const been = done.includes(x.id), kind = i === at ? "now" : been ? "been" : i === at + 1 || i === at - 1 ? "next" : "far";
        return <li key={x.id} data-kind={kind}><button type="button" aria-current={i === at ? "step" : undefined} aria-label={`${x.title}${been ? say(", done") : ""}`} title={x.title} onClick={() => go(i)}>{kind !== "far" && <Sign id={x.key} />}{(kind === "now" || kind === "next") && <span>{x.title}</span>}{been && kind !== "now" && <svg className="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11" /></svg>}</button></li>;
      })}</ol>
        <div className="step-pick">
          <button type="button" disabled={!at} aria-label={say("Previous step")} onClick={() => go(at - 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.500 5l-7 7 7 7" /></svg></button>
          <label><span className="sr-only">{say("Steps")}</span><select value={at} onChange={(e) => go(Number(e.target.value))}>{stages.map((x, i) => <option key={x.id} value={i}>{`${i + 1}/${stages.length}  ${x.title}${done.includes(x.id) ? " \u2713" : ""}`}</option>)}</select></label>
          <button type="button" disabled={!next} aria-label={say("Next step")} onClick={() => go(at + 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.500 5l7 7-7 7" /></svg></button>
        </div></nav>
      <div className="step-panel" ref={panel}>
        <p className="step-say" aria-hidden="true"><Qube size={64} mood={hop || is || all ? "happy" : "calm"} /><em key={s.key}>{say(s.line ?? says[s.key])}</em></p>
        {stages.map((x, i) => <section key={x.id} hidden={i !== at} aria-labelledby={`ask-${x.key}`}><h2 id={`ask-${x.key}`} data-ask tabIndex={-1}>{x.ask}</h2>{x.body}</section>)}
      </div>
      <div className="onward-row">
        <button type="button" className="onward" data-hop={hop} onClick={finish} disabled={is && !next}>
          {hop && <Burst />}
          <span>{next ? <>{is ? say("Carry on to") : say("I am done here. Next:")}<strong>{next.title}</strong></> : <>{is ? say("All steps done") : say("Last one")}<strong>{is ? say("Come back for today's 15 minutes") : say("Finish the path")}</strong></>}</span>
          {next && <Sign id={next.key} />}
        </button>
        {is && <Mini icon="undo" onClick={() => toggleDone(s.id)}>{say("Not done yet")}</Mini>}
      </div>
    </div>
  );
}

const day = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

/** One short exercise a day. Days are counted, but nothing is lost when one is missed. */
export function Today({ slug, tasks, toy }: { slug: string; tasks: readonly string[]; toy?: ReactNode }) {
  const say = useSay();
  const key = `freeskills-daily:${slug}`;
  const [now, setNow] = useState(""), [days, setDays] = useState<string[]>([]);
  useEffect(() => {
    const t = setTimeout(() => { setNow(day()); try { const v = JSON.parse(localStorage.getItem(key) ?? "[]"); if (Array.isArray(v)) setDays(v.filter((x) => typeof x === "string")); } catch {} }, 0);
    return () => clearTimeout(t);
  }, [key]);
  const did = days.includes(now), n = now ? Math.floor(Date.parse(`${now}T00:00:00Z`) / 864e5) % tasks.length : 0;
  const mark = () => { const v = did ? days.filter((d) => d !== now) : [...days, now]; setDays(v); try { localStorage.setItem(key, JSON.stringify(v)); } catch {} };
  return (
    <div className="today" data-did={did}>
      {toy ?? <Picture slug="today" />}
      <p className="today-kind">{say("Today, 15 minutes")}</p>
      <p className="today-task" style={{ visibility: now ? "visible" : "hidden" }}>{tasks[n]}</p>
      <button type="button" className="button small" aria-pressed={did} onClick={mark}>{did ? say("Done for today") : say("I did it")}</button>
      <p className="today-count" role="status">{days.length ? say(days.length === 1 ? "1 day of practice so far" : "{n} days of practice so far", { n: days.length }) : say("A new one every day")}</p>
    </div>
  );
}

/** Hackathons that are not over yet. */
export function Upcoming({ cards }: { cards: Card[] }) {
  const [now, setNow] = useState("");
  useEffect(() => { const t = setTimeout(() => setNow(day()), 0); return () => clearTimeout(t); }, []);
  const open = cards.filter((c) => !now || !c.until || c.until >= now);
  if (!open.length) return null;
  return <Row className="you-board">{open.map((c, i) => <LearnCard key={c.id} card={c} order={i} />)}</Row>;
}

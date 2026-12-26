"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Burst } from "@/components/Burst";
import { LearnCard } from "@/components/LearnCard";
import type { Card } from "@/content/cards";
import { toggleDone, useDone } from "@/lib/progress";

type Stage = { id: string; key: string; title: string; ask: string; body: ReactNode };

/** One step on the screen at a time. Finished steps fill in. */
export function SkillSteps({ stages }: { stages: Stage[] }) {
  const done = useDone();
  const [at, setAt] = useState(0);
  const [just, setJust] = useState(false);
  const top = useRef<HTMLDivElement>(null), panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = setTimeout(() => {
      const wanted = stages.findIndex((s) => s.key === location.hash.slice(1));
      let saved: string[] = [];
      try { saved = JSON.parse(localStorage.getItem("freeskills-path-v1") ?? "[]"); } catch {}
      const open = stages.findIndex((s) => !saved.includes(s.id));
      setAt(wanted >= 0 ? wanted : Math.max(0, open));
    }, 0);
    return () => clearTimeout(t);
  }, [stages]);
  const go = (i: number) => {
    setAt(i); history.replaceState(null, "", `#${stages[i].key}`);
    setTimeout(() => { panel.current?.querySelectorAll<HTMLElement>("[data-ask]")[i]?.focus({ preventScroll: true }); if (top.current!.getBoundingClientRect().top < 0) top.current!.scrollIntoView(); }, 0);
  };
  const s = stages[at], is = done.includes(s.id), next = stages[at + 1];
  const finish = () => { if (!is) { toggleDone(s.id); setJust(true); setTimeout(() => setJust(false), 900); } if (next) go(at + 1); };
  return (
    <div className="steps" ref={top}>
      <nav aria-label="Steps"><ol>{stages.map((x, i) => (
        <li key={x.id}><button type="button" aria-current={i === at ? "step" : undefined} data-done={done.includes(x.id)} onClick={() => go(i)}><i aria-hidden="true">{done.includes(x.id) ? <svg viewBox="0 0 24 24"><path d="M5 13l5 5 9-11" /></svg> : i + 1}</i><span>{x.title}</span>{done.includes(x.id) && <span className="sr-only"> (done)</span>}</button></li>
      ))}</ol></nav>
      <div className="step-panel" ref={panel}>
        {stages.map((x, i) => <section key={x.id} hidden={i !== at} aria-labelledby={`ask-${x.key}`}><h2 id={`ask-${x.key}`} data-ask tabIndex={-1}>{x.ask}</h2>{x.body}</section>)}
      </div>
      <p className="step-foot">
        {just && <Burst />}
        <button type="button" className="button" onClick={finish} disabled={is && !next}>{next ? `${is ? "Next" : "Done. Next"}: ${next.title}` : is ? "All six steps done" : "Finish the last step"}</button>
        {is && <button type="button" className="text-button" onClick={() => toggleDone(s.id)}>Not done yet</button>}
      </p>
    </div>
  );
}

const day = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

/** One short exercise a day. Days are counted, but nothing is lost when one is missed. */
export function Today({ slug, tasks }: { slug: string; tasks: readonly string[] }) {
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
      <p className="today-kind">Today, 15 minutes</p>
      <p className="today-task" style={{ visibility: now ? "visible" : "hidden" }}>{tasks[n]}</p>
      <button type="button" className="button small" aria-pressed={did} onClick={mark}>{did ? "Done for today" : "I did it"}</button>
      <p className="today-count" role="status">{days.length ? `${days.length} ${days.length === 1 ? "day" : "days"} of practice so far` : "A new one every day"}</p>
    </div>
  );
}

/** Hackathons that are not over yet. */
export function Upcoming({ cards }: { cards: Card[] }) {
  const [now, setNow] = useState("");
  useEffect(() => { const t = setTimeout(() => setNow(day()), 0); return () => clearTimeout(t); }, []);
  const open = cards.filter((c) => !now || !c.until || c.until >= now);
  if (!open.length) return null;
  return <ul className="you-board">{open.map((c, i) => <LearnCard key={c.id} card={c} order={i} />)}</ul>;
}

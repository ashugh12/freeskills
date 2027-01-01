"use client";
import { useSay } from "@/lib/say";
import { Icon as Picture } from "@/components/Icon";
import { useEffect, useState, type ReactNode } from "react";
import { Row } from "@/components/Row";
import { LearnCard } from "@/components/LearnCard";
import type { Card } from "@/content/plan";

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

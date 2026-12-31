"use client";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/Go";
import { Preview } from "@/components/Preview";
import type { Kind } from "@/content/effects";
import { flat } from "@/lib/job-filter";
import { MOST } from "@/lib/prompt-build";

type Card = { id: string; kind: Kind; group: string; name: string; also?: string; means: string };
const KEY = "freeskills-effects";
/** All effects, with a picture for each. What people add here waits in a bar at the bottom until they build the prompt. */
export function EffectGrid({ list }: { list: Card[] }) {
  const [kind, setKind] = useState<Kind>("video"), [find, setFind] = useState(""), [picked, setPicked] = useState<string[]>([]), q = flat(find.trim()), now = useRef<string[]>([]);
  useEffect(() => { const t = setTimeout(() => { try { const a = JSON.parse(sessionStorage.getItem(KEY) ?? "[]"); if (Array.isArray(a)) setPicked((now.current = a.filter((x) => list.some((e) => e.id === x)).slice(0, MOST))); } catch { /* no storage */ } }, 0); return () => clearTimeout(t); }, [list]);
  const keep = (a: string[]) => { now.current = a; setPicked(a); try { sessionStorage.setItem(KEY, JSON.stringify(a)); } catch { /* no storage */ } };
  const shown = list.filter((e) => (q ? flat(`${e.name} ${e.also ?? ""} ${e.means} ${e.group}`).includes(q) : e.kind === kind)), groups = [...new Set(shown.map((e) => e.group))];
  // One prompt makes one thing. The kind with more words wins, and the other words still go along.
  const to = picked.filter((id) => list.find((e) => e.id === id)!.kind === "website").length * 2 > picked.length ? "website" : "video";
  return (
    <div className="pl-fx">
      <div className="pl-tools"><div role="group" aria-label="What do you make?">{(["video", "website"] as const).map((k) => <button key={k} type="button" className="pill" aria-pressed={!q && kind === k} onClick={() => { setKind(k); setFind(""); }}>{k === "video" ? "Video" : "Website"} <small>{list.filter((e) => e.kind === k).length}</small></button>)}</div>
        <label><span className="sr-only">Find an effect</span><input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Zoom, text, chart" autoComplete="off" /></label></div>
      <p className="sr-only" role="status">{q ? `${shown.length} effects` : ""}</p>
      {!shown.length && <p>No effect matches. Try what it does, such as <button type="button" className="fx-act" onClick={() => setFind("zoom")}>zoom</button> or <button type="button" className="fx-act" onClick={() => setFind("letter")}>letter</button>.</p>}
      {groups.map((g) => <section key={g} aria-label={g}><h3>{g}</h3><ul className="pl-grid pl-small">{shown.filter((e) => e.group === g).map((e) => { const on = picked.includes(e.id), full = !on && picked.length >= MOST; return (
        <li key={e.id} data-card data-on={on || undefined}><Link href={`/prompts/${e.id}/`}><Preview id={e.id} name={e.name} /><strong>{e.name}</strong><span>{e.means}</span></Link>
          <button type="button" className="fx-add" aria-pressed={on} disabled={full} onClick={() => keep(now.current.includes(e.id) ? now.current.filter((x) => x !== e.id) : [...now.current, e.id].slice(0, MOST))}>{on ? "Added" : "Add"}<span className="sr-only"> {e.name}</span></button></li>); })}</ul></section>)}
      {picked.length > 0 && <div className="pl-tray" role="region" aria-label="Your words"><p><b>{picked.length} of {MOST}</b> <span>{picked.map((id) => list.find((e) => e.id === id)!.name).join(", ")}</span></p><button type="button" className="fx-act" onClick={() => keep([])}>Clear</button><Link className="button" href={`/prompts/build/${to}/?with=${picked.join(",")}`}>Build the prompt</Link></div>}
    </div>
  );
}

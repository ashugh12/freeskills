"use client";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/Go";
import { EffectFilm } from "@/components/EffectFilm";
import type { Kind } from "@/content/effects";
import { useFind } from "@/lib/use-find";
import { flat } from "@/lib/job-filter";
import { MOST } from "@/lib/prompt-build";

type Card = { id: string; group: string; name: string; also?: string; means: string };
/** The effects of one kind, with a film for each. What people add here waits in a bar at the bottom until they build the prompt. */
export function EffectGrid({ kind, list, tries }: { kind: Kind; list: Card[]; /** Two words that find something. */ tries: string[] }) {
  const KEY = `freeskills-effects-${kind}`, { find, setFind } = useFind(), [picked, setPicked] = useState<string[]>([]), q = flat(find.trim()), now = useRef<string[]>([]);
  useEffect(() => { const t = setTimeout(() => { try { const a = JSON.parse(sessionStorage.getItem(KEY) ?? "[]"); if (Array.isArray(a)) setPicked((now.current = a.filter((x) => list.some((e) => e.id === x)).slice(0, MOST))); } catch { /* no storage */ } }, 0); return () => clearTimeout(t); }, [KEY, list]);
  const keep = (a: string[]) => { now.current = a; setPicked(a); try { sessionStorage.setItem(KEY, JSON.stringify(a)); } catch { /* no storage */ } };
  const shown = q ? list.filter((e) => flat(`${e.name} ${e.also ?? ""} ${e.means} ${e.group}`).includes(q)) : list, groups = [...new Set(shown.map((e) => e.group))];
  return (
    <div className="pl-fx">
      <div className="pl-tools"><nav aria-label="Groups">{[...new Set(list.map((e) => e.group))].map((g) => <a key={g} href={`#${slug(g)}`} onClick={() => setFind("")}>{g}</a>)}</nav>
        <label><span className="sr-only">Find an effect</span><input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder={`Find one of ${list.length}`} autoComplete="off" /></label></div>
      <p className="sr-only" role="status">{q ? `${shown.length} effects` : ""}</p>
      {!shown.length && <p>No effect matches. Try what it does, such as {tries.map((x, i) => <span key={x}>{i > 0 && " or "}<button type="button" className="fx-act" onClick={() => setFind(x)}>{x}</button></span>)}.</p>}
      {groups.map((g) => <section key={g} id={slug(g)} aria-label={g}><h2>{g}</h2><ul className="pl-grid">{shown.filter((e) => e.group === g).map((e) => { const on = picked.includes(e.id), full = !on && picked.length >= MOST; return (
        <li key={e.id} data-card data-on={on || undefined}><Link href={`/prompts/${e.id}/`}><EffectFilm id={e.id} name={e.name} /><strong>{e.name}</strong><span>{e.means}</span></Link>
          <button type="button" className="fx-add" aria-pressed={on} disabled={full} onClick={() => keep(now.current.includes(e.id) ? now.current.filter((x) => x !== e.id) : [...now.current, e.id].slice(0, MOST))}>{on ? "Added" : "Add"}<span className="sr-only"> {e.name}</span></button></li>); })}</ul></section>)}
      {picked.length > 0 && <div className="pl-tray" role="region" aria-label="Your effects"><p><b>{picked.length} of {MOST}</b> <span>{picked.map((id) => list.find((e) => e.id === id)!.name).join(", ")}</span></p><button type="button" className="fx-act" onClick={() => keep([])}>Clear</button><Link className="button" href={`/prompts/build/${kind}/?with=${picked.join(",")}`}>Put them in one prompt</Link></div>}
    </div>
  );
}
const slug = (g: string) => g.toLowerCase().replace(/ /g, "-");

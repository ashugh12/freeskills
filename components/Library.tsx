"use client";
import { useState } from "react";
import { useCopy } from "@/components/CopyBox";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { countEvent } from "@/lib/count";

export type Item = { id: string; kind: "learn" | "work"; group: string; name: string; line: string; icon: string; command: string; href: string; zip?: string; by?: string };
const STEP = 12;
const flat = (s: string) => s.toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim();

function Row({ x }: { x: Item }) {
  const { copy, word } = useCopy();
  return (
    <li>
      <Link className="lib-top" href={x.href}><Picture slug={x.icon} /><span><strong>{x.name}</strong><span>{x.line}</span></span></Link>
      <div className="lib-do">
        {x.zip && <a className="lib-go" href={x.zip} download onClick={() => countEvent(`zip/${x.id}`)}>Download<span className="sr-only"> {x.name}</span></a>}
        <button type="button" className={x.zip ? "" : "lib-go"} aria-live="polite" onClick={() => { copy(x.command); countEvent(`install/${x.id}`); }}>{word === "Copy" ? "Copy install line" : word}<span className="sr-only"> for {x.name}</span></button>
        {!x.zip && <a className="lib-how" href="#use">How?<span className="sr-only"> How to use the install line</span></a>}
        {x.by && <span className="lib-by">by {x.by}</span>}
      </div>
    </li>
  );
}

/** Every skill for an AI app in one place: ours that teach, and other people's that do a job. */
export function Library({ items }: { items: Item[] }) {
  const [kind, setKind] = useState<Item["kind"]>("learn"), [term, setTerm] = useState(""), [group, setGroup] = useState(""), [most, setMost] = useState(STEP);
  const q = flat(term), hit = q ? items.filter((x) => q.split(" ").every((w) => flat(`${x.name} ${x.line} ${x.group} ${x.id}`).includes(w))) : items.filter((x) => x.kind === kind && (!group || x.group === group));
  const groups = [...new Set(items.filter((x) => x.kind === kind).map((x) => x.group))], shown = hit.slice(0, most);
  const count = (k: Item["kind"]) => items.filter((x) => x.kind === k).length;
  const turn = (k: Item["kind"]) => { setKind(k); setGroup(""); setMost(STEP); };
  return (
    <div className="lib">
      <input type="search" value={term} onChange={(e) => { setTerm(e.target.value); setMost(STEP); }} placeholder={`Search ${items.length} skills`} aria-label="Search the skill library" />
      {!q && <>
        <div className="lib-kinds" role="group" aria-label="What the skill does">
          <button type="button" aria-pressed={kind === "learn"} onClick={() => turn("learn")}><strong>Teach me</strong><span>{count("learn")} skills</span></button>
          <button type="button" aria-pressed={kind === "work"} onClick={() => turn("work")}><strong>Work with me</strong><span>{count("work")} skills</span></button>
        </div>
        <div className="lib-groups" role="group" aria-label="Group">{["", ...groups].map((g) => <button key={g} type="button" className="pill" aria-pressed={g === group} onClick={() => { setGroup(g); setMost(STEP); }}>{g || "All"}</button>)}</div>
      </>}
      <p className="sr-only" role="status">{hit.length} skills</p>
      {hit.length ? <ul className="lib-list">{shown.map((x) => <Row key={x.kind + x.id} x={x} />)}</ul> : <p className="lib-none">No skill has that name. Try one simple word, such as data or design.</p>}
      {hit.length > most && <button type="button" className="button quiet more-jobs" onClick={() => setMost(most + STEP)}>Show {Math.min(STEP, hit.length - most)} more</button>}
    </div>
  );
}

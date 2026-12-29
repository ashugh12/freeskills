"use client";
import { useState } from "react";
import { liveSearch } from "@/lib/live-search";
import { OpeningCard } from "@/components/OpeningCard";
import type { Opening } from "@/content/openings";

/** A short list first. A new filter starts from the top again. */
const STEP = 20;
type Named = { id: string; name: string };
/** Full-time roles or internships, from companies' own job boards. */
export function OpeningBoard({ jobs, fields, skills, word }: { jobs: Opening[]; fields: Named[]; skills: Named[]; word: string }) {
  const [field, setField] = useState("all"), [skill, setSkill] = useState("all"), [where, setWhere] = useState("all"), [term, setTerm] = useState(""), [page, setPage] = useState({ key: "", most: STEP });
  const q = term.trim().toLowerCase(), name = (l: Named[], id: string) => l.find((x) => x.id === id)?.name;
  const shown = jobs.filter((j) => (field === "all" || j.field === field) && (field !== "tech" || skill === "all" || j.skills.includes(skill)) && (where === "all" || (where === "india" ? j.india : j.remote)) && (!q || `${j.title} ${j.company} ${j.place}`.toLowerCase().includes(q)));
  const key = [field, skill, where, q].join(), most = page.key === key ? page.most : STEP;
  const words = term.trim() || (field === "tech" && skill !== "all" && name(skills, skill)) || (field !== "all" && name(fields, field)) || "";
  return (
    <div className="board">
      <label className="pool-search"><span className="sr-only">Search jobs</span><input type="search" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Frontend, design, Bengaluru" /></label>
      <div className="chips" role="group" aria-label="Kind of work">{[{ id: "all", name: "All fields" }, ...fields].map((f) => <button key={f.id} type="button" aria-pressed={field === f.id} onClick={() => setField(f.id)}>{f.name}</button>)}</div>
      <div className="board-tools">
        {field === "tech" && <label><span>Skill</span><select value={skill} onChange={(e) => setSkill(e.target.value)}><option value="all">Every skill</option>{skills.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>}
        <label><span>Where</span><select value={where} onChange={(e) => setWhere(e.target.value)}><option value="all">Anywhere</option><option value="india">India</option><option value="remote">Remote</option></select></label>
      </div>
      <p className="pool-count" aria-live="polite"><b>{shown.length}</b> {shown.length === 1 ? "job" : "jobs"}</p>
      {!shown.length && <p>Nothing here matches. Try another word, or use the live search below.</p>}
      <ul className="jobs16">{shown.slice(0, most).map((j) => <OpeningCard h="h2" key={j.url} j={j} />)}</ul>
      {shown.length > most && <button type="button" className="button quiet more-jobs" onClick={() => setPage({ key, most: most + STEP })}>Show {Math.min(STEP, shown.length - most)} more</button>}
      <section className="pool-live" aria-labelledby="pool-live">
        <h2 id="pool-live">Not here?</h2>
        <p>Search the big job sites, live{words && <>, for <b>{words} {word}</b></>}.</p>
        <ul className="titles">{liveSearch(`${words} ${word}`.trim()).map(([n, url]) => <li key={n}><a href={url} target="_blank" rel="noopener noreferrer">{n}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
      </section>
    </div>
  );
}

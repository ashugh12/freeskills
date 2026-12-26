"use client";
import { LogoNote } from "@/components/CompanyLogo";
import { JobCard } from "@/components/JobCard";
import { useEffect, useState } from "react";
import type { Job } from "@/content/jobs";

type Named = { id: string; name: string };
type Place = Named & { seen: string };
const STEP = 24;
/** Ordinary jobs, not only AI work. Each one opens a live search for the same words. */
const live = (words: string): [string, string][] => [
  ["LinkedIn", `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(words)}`],
  ["Indeed", `https://www.indeed.com/jobs?q=${encodeURIComponent(words)}`],
  ["Naukri, India", `https://www.naukri.com/${encodeURIComponent(words.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, ""))}-jobs`],
];

export function JobBoard({ jobs, fields, skills, platforms }: { jobs: Job[]; fields: Named[]; skills: Named[]; platforms: Place[] }) {
  const [field, setField] = useState("all");
  const [skill, setSkill] = useState("all");
  const [platform, setPlatform] = useState("all");
  const [india, setIndia] = useState(false);
  const [term, setTerm] = useState("");
  const [most, setMost] = useState(STEP);
  useEffect(() => {
    const asked = new URLSearchParams(location.search).get("field");
    if (!asked || !fields.some((f) => f.id === asked)) return;
    const t = setTimeout(() => setField(asked), 0);
    return () => clearTimeout(t);
  }, [fields]);
  const from = <T,>(set: (v: T) => void) => (v: T) => { set(v); setMost(STEP); };

  const q = term.trim().toLowerCase(), byName = (list: Named[], id: string) => list.find((x) => x.id === id)?.name;
  const shown = jobs.filter((j) =>
    (field === "all" || j.field === field) && (field !== "tech" || skill === "all" || j.skills?.includes(skill)) && (platform === "all" || j.platform === platform) && (!india || j.india) &&
    (!q || `${j.title} ${j.needs ?? ""}`.toLowerCase().includes(q)));
  const words = term.trim() || (field === "tech" && skill !== "all" && byName(skills, skill)) || (field !== "all" && byName(fields, field)) || "";

  return (
    <div className="board">
      <label className="pool-search"><span className="sr-only">Search jobs</span><input type="search" value={term} onChange={(e) => from(setTerm)(e.target.value)} placeholder="Teacher, nurse, frontend" /></label>
      <div className="chips" role="group" aria-label="Kind of work">
        {[{ id: "all", name: "All jobs" }, ...fields].map((f) => (
          <button key={f.id} type="button" aria-pressed={field === f.id} onClick={() => from(setField)(f.id)}>{f.name}</button>
        ))}
      </div>
      <div className="board-tools">
        {field === "tech" && <label><span>Skill</span>
          <select value={skill} onChange={(e) => from(setSkill)(e.target.value)}>
            <option value="all">Every skill</option>
            {skills.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>}
        <label><span>Platform</span>
          <select value={platform} onChange={(e) => from(setPlatform)(e.target.value)}>
            <option value="all">All platforms</option>
            {platforms.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </label>
        <label className="board-check"><input type="checkbox" checked={india} onChange={(e) => from(setIndia)(e.target.checked)} />Names India</label>
      </div>
      <p className="pool-count" aria-live="polite"><b>{shown.length}</b> {shown.length === 1 ? "job" : "jobs"}</p>
      {shown.length === 0 && <p>Nothing here matches. Try another word, or use the live search below.</p>}
      <ul className="jobs16">{shown.slice(0, most).map((j, i) => <JobCard key={`${j.title}${j.platform}${j.pay}${i}`} j={j} />)}</ul>
      {shown.length > most && <p><button type="button" className="button quiet" onClick={() => setMost(most + STEP)}>Show more</button></p>}
      <section className="pool-live" aria-labelledby="pool-live">
        <h2 id="pool-live">Want an ordinary job?</h2>
        <p>The jobs above are contract work that trains AI. For {words ? <>every other <b>{words.toLowerCase() === "ai" ? "AI" : words}</b> job</> : "every other kind of job"}, search the big job sites, live.</p>
        <ul className="titles">{live(words || "jobs").map(([name, url]) => <li key={name}><a href={words ? url : new URL(url).origin} target="_blank" rel="noopener noreferrer">{name}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
      </section>
      <p className="fine">{platforms.map((p) => `${p.name}: ${p.seen}`).join(" ")} Each card opens the platform, so search for the title there. With a referral link, I may be paid if you join. <LogoNote /></p>
    </div>
  );
}

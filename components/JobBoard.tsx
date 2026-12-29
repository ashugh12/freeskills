"use client";
import { liveSearch } from "@/lib/live-search";
import { LogoNote } from "@/components/CompanyLogo";
import { JobCard } from "@/components/JobCard";
import { useEffect, useState } from "react";
import type { Job } from "@/content/jobs";

/** A short list first. A new filter starts from the top again. */
const STEP = 20;
type Named = { id: string; name: string };
type Topic = Named & { field: string };
type Place = Named & { seen: string };
export function JobBoard({ jobs, fields, skills, platforms }: { jobs: Job[]; fields: Named[]; skills: Topic[]; platforms: Place[] }) {
  const [field, setField] = useState("all");
  const [skill, setSkill] = useState("all");
  const [platform, setPlatform] = useState("all");
  const [india, setIndia] = useState(false);
  const [term, setTerm] = useState("");
  const [page, setPage] = useState({ key: "", most: STEP });
  useEffect(() => {
    const asked = new URLSearchParams(location.search).get("field");
    if (!asked || !fields.some((f) => f.id === asked)) return;
    const t = setTimeout(() => setField(asked), 0);
    return () => clearTimeout(t);
  }, [fields]);

  const q = term.trim().toLowerCase(), byName = (list: Named[], id: string) => list.find((x) => x.id === id)?.name;
  const topics = skills.filter((s) => s.field === field);
  const shown = jobs.filter((j) =>
    (field === "all" || j.field === field) && (!topics.length || skill === "all" || j.skills?.includes(skill)) && (platform === "all" || j.platform === platform) && (!india || j.india) &&
    (!q || `${j.title} ${j.needs ?? ""}`.toLowerCase().includes(q)));
  const key = [field, skill, platform, india, q].join(), most = page.key === key ? page.most : STEP;
  const words = term.trim() || (topics.length > 0 && skill !== "all" && byName(topics, skill)) || (field !== "all" && byName(fields, field)) || "";

  return (
    <div className="board">
      <label className="pool-search"><span className="sr-only">Search jobs</span><input type="search" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Teacher, nurse, frontend" /></label>
      <div className="chips" role="group" aria-label="Kind of work">
        {[{ id: "all", name: "All jobs" }, ...fields].map((f) => (
          <button key={f.id} type="button" aria-pressed={field === f.id} onClick={() => { setField(f.id); setSkill("all"); }}>{f.name}</button>
        ))}
      </div>
      <div className="board-tools">
        {topics.length > 0 && <label><span>{field === "tech" ? "Skill" : "Subject"}</span>
          <select value={skill} onChange={(e) => setSkill(e.target.value)}>
            <option value="all">{field === "tech" ? "Every skill" : "Every subject"}</option>
            {topics.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>}
        <label><span>Platform</span>
          <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
            <option value="all">All platforms</option>
            {platforms.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </label>
        <label className="board-check"><input type="checkbox" checked={india} onChange={(e) => setIndia(e.target.checked)} />Names India</label>
      </div>
      <p className="pool-count" aria-live="polite"><b>{shown.length}</b> {shown.length === 1 ? "job" : "jobs"}</p>
      {shown.length === 0 && <p>Nothing here matches. Try another word, or use the live search below.</p>}
      <ul className="jobs16">{shown.slice(0, most).map((j, i) => <JobCard key={`${j.title}${j.platform}${j.pay}${i}`} h="h2" j={j} />)}</ul>
      {shown.length > most && <button type="button" className="button quiet more-jobs" onClick={() => setPage({ key, most: most + STEP })}>Show {Math.min(STEP, shown.length - most)} more</button>}
      <section className="pool-live" aria-labelledby="pool-live">
        <h2 id="pool-live">Want an ordinary job?</h2>
        <p>The jobs above are contract work that trains AI. For {words ? <>every other <b>{words.toLowerCase() === "ai" ? "AI" : words}</b> job</> : "every other kind of job"}, search the big job sites, live.</p>
        <ul className="titles">{liveSearch(words || "jobs").map(([name, url]) => <li key={name}><a href={words ? url : new URL(url).origin} target="_blank" rel="noopener noreferrer">{name}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
      </section>
      <p className="fine">{platforms.map((p) => `${p.name}: ${p.seen}`).join(" ")} Some cards open the exact role. For the others, search for the title on the platform. With a referral link, I may earn money if you are hired. <LogoNote /></p>
    </div>
  );
}

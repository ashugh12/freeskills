"use client";
import { Fragment, useMemo, useState } from "react";
import { Checked } from "@/components/Checked";
import { JobCard } from "@/components/JobCard";
import { JobNext } from "@/components/JobNext";
import { JobTools } from "@/components/JobTools";
import type { Counts } from "@/components/JobTypes";
import type { Job } from "@/content/jobs";
import { hits, type Allowed } from "@/lib/job-filter";
import { homeOf } from "@/lib/home-of";
import { liveSearch } from "@/lib/live-search";
import { useBoard } from "@/lib/use-board";

/** A short list first. A new filter starts from the top again. */
const STEP = 20;
type Named = { id: string; name: string };
const asList = (d: unknown) => { if (!Array.isArray(d)) throw new Error("unknown file"); return d as Job[]; };
/** Contract work that trains AI, with the pay as advertised. */
export function JobBoard({ first, total, file, counts, fields, skills, platforms, read }: { first: Job[]; total: number; file: string; counts: Counts; fields: Named[]; skills: (Named & { field: string })[]; platforms: Named[]; read: string }) {
  const allowed = useMemo<Allowed>(() => ({ field: fields, skill: skills, where: [{ id: "india", name: "Names India" }], platform: platforms }), [fields, skills, platforms]);
  const { looking: l, change, reset, list, whole, state, load, search } = useBoard({ first, total, file, allowed, open: asList, name: "contract" }), [page, setPage] = useState({ key: "", most: STEP }), [last, setLast] = useState<Job | null>(null);
  const name = (from: Named[], id: string) => from.find((x) => x.id === id)?.name;
  const shown = list.filter((j) => (!l.field || j.field === l.field) && (!l.skill || j.skills?.includes(l.skill)) && (!l.platform || j.platform === l.platform) && (!l.where || j.india) && hits(`${j.title} ${j.needs ?? ""} ${name(platforms, j.platform) ?? ""}${j.india ? " india" : ""}`, l.q));
  /** Where somebody can practise for this job. */
  const study = (j: Job) => { const s = skills.find((x) => j.skills?.includes(x.id)), f = fields.find((x) => x.id === j.field); return s ? { href: homeOf(s.field === "humanities" ? `hu-${s.id}` : s.id), name: s.name } : f && f.id !== "tech" ? { href: `/fields/${f.id}/`, name: f.name } : { href: "/picks/ai-training/", name: "AI training work" }; };
  const most = page.key === search ? page.most : STEP, words = l.q.trim() || (l.skill && name(skills, l.skill)) || (l.field && name(fields, l.field)) || "";
  const start = !search && whole ? [...first, ...shown.filter((j) => !first.some((f) => f.title === j.title && f.platform === j.platform && f.pay === j.pay))] : shown;
  return (
    <div className="board">
      <JobTools on="contract" counts={counts} allowed={allowed} looking={l} change={change} reset={reset} load={load} shown={search || whole ? shown.length : total} search={search} busy={!!search && state === "loading"} hint="Teacher, nurse, frontend" note={<Checked read={read} by="paid by the hour. Referral links are marked." />} />
      {state === "failed" && <p className="job-trouble" role="alert">The full list did not load. You can still use the first {first.length} below. <button type="button" onClick={load}>Try again</button></p>}
      {!shown.length && (state === "loading" ? <p className="job-none">Reading all {total} jobs</p> : <p className="job-none">No job here matches{l.q.trim() && <> <b>{l.q.trim()}</b></>}. Try one shorter word, <button type="button" onClick={reset}>clear everything</button>, or search the big sites below.</p>)}
      <ul className="jobs16">{start.slice(0, most).map((j, i) => <Fragment key={`${j.title}${j.platform}${j.pay}${i}`}><JobCard h="h2" j={j} onOpen={() => setLast(j)} />{last === j && <JobNext {...study(j)} />}</Fragment>)}</ul>
      {(start.length > most || (!whole && !search && total > list.length)) && <button type="button" className="button quiet more-jobs" disabled={state === "loading"} onClick={() => { load(); setPage({ key: search, most: most + STEP }); }}>{state === "loading" ? "Reading more" : `Show ${Math.min(STEP, (search || whole ? start.length : total) - Math.min(most, start.length))} more`}</button>}
      <section className="pool-live" aria-labelledby="pool-live">
        <h2 id="pool-live">Want an ordinary job?</h2>
        <p>The jobs above are contract work that trains AI. For {words ? <>every other <b>{words.toLowerCase() === "ai" ? "AI" : words}</b> job</> : "every other kind of job"}, search the big job sites, live.</p>
        <ul className="titles">{liveSearch(words || "jobs").map(([n, url]) => <li key={n}><a href={words ? url : new URL(url).origin} target="_blank" rel="noopener noreferrer">{n}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
      </section>
    </div>
  );
}

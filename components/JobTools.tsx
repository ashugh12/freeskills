"use client";
import { useRef, type ReactNode } from "react";
import { JobTypes, type Counts } from "@/components/JobTypes";
import type { Allowed, Looking } from "@/lib/job-filter";

const words: Record<"field" | "skill" | "where" | "platform", [label: string, all: string]> = { field: ["Field", "All fields"], skill: ["Skill", "Every skill"], where: ["Place", "Anywhere"], platform: ["Platform", "All platforms"] };
/** Search, the three kinds of work, and one button that holds every filter. */
export function JobTools({ on, counts, allowed, looking, change, reset, load, shown, search, busy, note, hint }: { on: keyof Counts; counts: Counts; allowed: Allowed; looking: Looking; change: (p: Partial<Looking>) => void; reset: () => void; load: () => void; shown: number; search: string; busy: boolean; note: ReactNode; hint: string }) {
  const box = useRef<HTMLDetailsElement>(null), input = useRef<HTMLInputElement>(null);
  const lists = { field: allowed.field, skill: allowed.skill.filter((s) => s.field === looking.field), where: allowed.where ?? [], platform: allowed.platform ?? [] };
  const parts = (Object.keys(lists) as (keyof typeof lists)[]).filter((k) => lists[k].length > 1), active = parts.filter((k) => looking[k]);
  const label = (k: keyof typeof lists) => (k === "skill" && looking.field === "humanities" ? ["Subject", "Every subject"] : words[k]);
  const only = new URLSearchParams({ ...(looking.q.trim() ? { q: looking.q.trim() } : {}), ...(looking.field ? { field: looking.field } : {}) }).toString();
  return (
    <div className="job-tools">
      <form role="search" className="pool-search" onSubmit={(e) => { e.preventDefault(); input.current?.blur(); }}><label className="sr-only" htmlFor="job-word">Search jobs by title, company or city</label><input ref={input} id="job-word" type="search" value={looking.q} onFocus={load} onChange={(e) => change({ q: e.target.value })} placeholder={hint} maxLength={60} enterKeyHint="search" autoComplete="off" /></form>
      <JobTypes on={on} counts={counts} search={only && `?${only}`} />
      <div className="job-line">
        <details className="job-filters" ref={box} onToggle={load} onKeyDown={(e) => { if (e.key === "Escape" && box.current?.open) { box.current.open = false; box.current.querySelector("summary")?.focus(); } }}>
          <summary>Filters{active.length > 0 && <b>{active.length}<span className="sr-only"> on</span></b>}</summary>
          <div>{parts.map((k) => <label key={k}><span>{label(k)[0]}</span><select value={looking[k]} onChange={(e) => change({ [k]: e.target.value })}><option value="">{label(k)[1]}</option>{lists[k].map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>)}</div>
        </details>
        <p className="pool-count" role="status"><b>{shown}</b> {shown === 1 ? "job" : "jobs"}{busy && ", reading the rest"}</p>
        {active.map((k) => { const name = lists[k].find((x) => x.id === looking[k])?.name; return <button key={k} type="button" className="job-chip" onClick={() => change({ [k]: "" })}>{name}<span className="sr-only">, remove this filter</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg></button>; })}
        {search && <button type="button" className="job-reset" onClick={() => { reset(); input.current?.focus({ preventScroll: true }); }}>Clear all</button>}
      </div>
      {note}
    </div>
  );
}

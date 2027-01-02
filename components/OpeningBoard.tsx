"use client";
import { Fragment, useMemo, useState } from "react";
import { Checked } from "@/components/Checked";
import { JobNext } from "@/components/JobNext";
import { JobTools } from "@/components/JobTools";
import type { Counts } from "@/components/JobTypes";
import { OpeningCard } from "@/components/OpeningCard";
import type { Opening } from "@/content/openings";
import { countries, countriesOf, type CountryId } from "@/lib/country";
import { hits, type Allowed } from "@/lib/job-filter";
import { homeOf } from "@/lib/home-of";
import { liveSearch } from "@/lib/live-search";
import { unpack } from "@/lib/openings-file";
import { useBoard } from "@/lib/use-board";

/** A short list first. A new filter starts from the top again. */
const STEP = 20;
type Named = { id: string; name: string };
/** Full-time roles or internships, from companies' own job boards. */
export function OpeningBoard({ type, first, total, file, counts, fields, skills, read, late, word }: { type: "full" | "intern"; first: Opening[]; total: number; file: string; counts: Counts; fields: Named[]; skills: Named[]; read: string | null; /** Boards that did not answer the last time. */ late: number; word: string }) {
  const allowed = useMemo<Allowed>(() => ({ field: fields, skill: skills.map((s) => ({ ...s, field: "tech" })), where: [...countries.map(({ id, name }) => ({ id, name })), { id: "remote", name: "Remote" }] }), [fields, skills]);
  const { looking: l, change, reset, list, whole, state, load, search } = useBoard({ first, total, file, allowed, open: unpack, name: type }), [page, setPage] = useState({ key: "", most: STEP }), [last, setLast] = useState("");
  const shown = list.filter((j) => (!l.field || j.field === l.field) && (!l.skill || j.skills.includes(l.skill)) && (!l.where || (l.where === "remote" ? j.remote : (l.where === "india" && j.india) || countriesOf(j.place).includes(l.where as CountryId))) && hits(`${j.title} ${j.company} ${j.place}${j.remote ? " remote" : ""}${j.india ? " india" : ""}`, l.q));
  const most = page.key === search ? page.most : STEP, name = (from: Named[], id: string) => from.find((x) => x.id === id)?.name, words = l.q.trim() || (l.skill && name(skills, l.skill)) || (l.field && name(fields, l.field)) || "";
  const study = (j: Opening) => { const s = skills.find((x) => j.skills.includes(x.id)), f = fields.find((x) => x.id === j.field); return s ? { href: homeOf(s.id), name: s.name } : f && f.id !== "tech" ? { href: `/fields/${f.id}/`, name: f.name } : { href: "/learn/", name: "a skill for it" }; };
  const count = search || whole ? shown.length : total;
  return (
    <div className="board">
      <JobTools on={type} counts={counts} allowed={allowed} looking={l} change={change} reset={reset} load={load} shown={count} search={search} busy={!!search && state === "loading"} hint="Design, London" note={<Checked read={read} late={late} />} />
      {state === "failed" && <p className="job-trouble" role="alert">The full list did not load. You can still use the first {first.length} below. <button type="button" onClick={load}>Try again</button></p>}
      {!shown.length && (total === 0 ? <p className="job-none">The list is filled in when the site is published. The live search below works now.</p> : state === "loading" ? <p className="job-none">Reading all {total} jobs</p> : <p className="job-none">No job here matches{l.q.trim() && <> <b>{l.q.trim()}</b></>}. Try one shorter word, <button type="button" onClick={reset}>clear everything</button>, or search the big sites below.</p>)}
      <ul className="jobs16">{shown.slice(0, most).map((j) => <Fragment key={j.url}>
        {/* A sponsor could stand here one day, after the first ten results. It is not built, and nothing is reserved for it.
            If a later release adds one, it must: be labelled as a sponsor; keep the order of the real jobs; reserve only its own
            height for this screen width in the first render; and leave no gap or jump when an ad blocker or an empty answer removes it.
            Never on the home page, the questions, lessons, quizzes, downloads or controls. */}
        <OpeningCard h="h2" j={j} onOpen={() => setLast(j.url)} />{last === j.url && <JobNext {...study(j)} />}</Fragment>)}</ul>
      {(shown.length > most || (!whole && !search && total > list.length)) && <button type="button" className="button quiet more-jobs" disabled={state === "loading"} onClick={() => { load(); setPage({ key: search, most: most + STEP }); }}>{state === "loading" ? "Reading more" : `Show ${Math.min(STEP, (search || whole ? shown.length : total) - Math.min(most, shown.length))} more`}</button>}
      <section className="pool-live" aria-labelledby="pool-live">
        <h2 id="pool-live">Not here?</h2>
        <p>Search the big job sites, live{words && <>, for <b>{words} {word}</b></>}.</p>
        <ul className="titles">{liveSearch(`${words} ${word}`.trim()).map(([n, url]) => <li key={n}><a href={url} target="_blank" rel="noopener noreferrer">{n}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
      </section>
    </div>
  );
}

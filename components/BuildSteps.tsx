"use client";
import { useEffect, useRef } from "react";
import { CopyBox } from "@/components/CopyBox";
import type { Part } from "@/content/build";
import { countEvent } from "@/lib/count";
import { toggleDone, useDone } from "@/lib/progress";

/** The steps of one project, all of them visible. The first one that is not done is marked. */
export function BuildSteps({ id, parts }: { id: string; parts: Part[] }) {
  const done = useDone(), next = parts.findIndex((p) => !done.includes(p.id)), opened = useRef(false);
  useEffect(() => { if (!opened.current) { opened.current = true; countEvent(`build/${id}/open`); } }, [id]);
  const tick = (p: Part, i: number) => { if (!done.includes(p.id)) countEvent(`build/${id}/${i + 1}`); toggleDone(p.id); };
  return (
    <>
      <p className="build-start"><a className="button" href={`#step-${(next < 0 ? 0 : next) + 1}`}>{next === 0 ? "Start step 1" : next < 0 ? "Look at it again" : `Continue with step ${next + 1}`}</a><span role="status">{parts.filter((p) => done.includes(p.id)).length} of {parts.length} done</span></p>
      <ol className="build-steps">{parts.map((p, i) => { const is = done.includes(p.id); return (
        <li key={p.id} id={`step-${i + 1}`} data-done={is} data-next={i === next}>
          <p className="build-when">Step {i + 1}, {p.time[0].toLowerCase() + p.time.slice(1)}</p>
          <h2>{p.title}</h2>
          <p>{p.text}</p>
          {p.points && <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>}
          {p.copy && <CopyBox label={p.copy.label} text={p.copy.text} />}
          {p.example && <div className="build-example"><p>{p.example.label}</p><dl>{p.example.rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>}
          <button type="button" className="button quiet" aria-pressed={is} onClick={() => tick(p, i)}>{is ? "Done. Undo" : "Mark step as done"}<span className="sr-only">: {p.title}</span></button>
        </li>); })}</ol>
    </>
  );
}

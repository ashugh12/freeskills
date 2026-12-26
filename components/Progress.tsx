"use client";
import { Mini } from "@/components/Mini";
import Link from "@/components/Go";
import { useState } from "react";
import { Burst } from "@/components/Burst";
import type { Outline } from "@/content";
import { toggleDone, useDone } from "@/lib/progress";

const flat = (outline: Outline) => outline.flatMap((stage) => stage.modules);

export function PathMap({ outline }: { outline: Outline }) {
  const done = useDone();
  const all = flat(outline);
  const count = all.filter((m) => done.includes(m.slug)).length;
  const next = all.find((m) => !done.includes(m.slug));
  return (
    <div className="map">
      {outline.map((stage) => (
        <div className="map-row" key={stage.id}>
          <Link className="map-stage" href={`/foundations/#${stage.id}`}>{stage.title}</Link>
          <div className="map-tiles">
            {stage.modules.map((m) => {
              const isDone = done.includes(m.slug);
              return (
                <Link
                  key={m.slug}
                  href={`/learn/${m.slug}/`}
                  className={`tile${isDone ? " is-done" : m === next ? " is-next" : ""}`}
                  title={m.title}
                  aria-label={`${m.title}${isDone ? ", completed" : ""}`}
                >
                  {all.indexOf(m) + 1}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
      <p className="map-note" aria-live="polite">
        {count === 0 ? "Each tile is a module. It fills in when you finish it." : `${count} of ${all.length} modules finished`}
      </p>
    </div>
  );
}

export function StartButton({ outline }: { outline: Outline }) {
  const done = useDone();
  const all = flat(outline);
  const next = all.find((m) => !done.includes(m.slug));
  if (!next) return <Link className="button" href="/project/">Build the foundation project</Link>;
  const started = all.some((m) => done.includes(m.slug));
  return (
    <Link className="button" href={`/learn/${next.slug}/`}>
      {started ? `Continue: ${next.title}` : "Start module 1"}
    </Link>
  );
}

export function DoneMark({ slug }: { slug: string }) {
  const isDone = useDone().includes(slug);
  return (
    <span className={`mark${isDone ? " is-done" : ""}`}>
      {isDone && <span className="sr-only">Completed</span>}
    </span>
  );
}

export function Finish({ id, siblings, next, kind = "build" }: { id: string; kind?: "build" | "read"; siblings: string[]; next: { href: string; label: string } }) {
  const done = useDone();
  const isDone = done.includes(id);
  const [justDone, setJustDone] = useState(false);
  return (
    <div className={`finish${isDone ? " is-done" : ""}`}>
      {isDone && justDone && <Burst />}
      <div role="status">
        <p className="finish-title">{isDone ? "Finished" : kind === "read" ? "Understood it?" : "Built it and passed the check?"}</p>
        <p>{isDone ? `That is ${siblings.filter((s) => done.includes(s)).length} of ${siblings.length}. Next up: ${next.label}.` : "Mark it as finished and its tile fills in."}</p>
      </div>
      <div className="finish-actions">
        {isDone ? <Link className="button invert" href={next.href}>Continue</Link>
                : <button className="button" type="button" onClick={() => { toggleDone(id); setJustDone(true); }}>Mark as finished</button>}
        {isDone ? <Mini icon="undo" onClick={() => { toggleDone(id); setJustDone(false); }}>Undo</Mini>
                : <Link href={next.href}>Skip to {next.label}</Link>}
      </div>
    </div>
  );
}

export function RoleButton({ steps }: { steps: { id: string; href: string; title: string }[] }) {
  const done = useDone();
  const next = steps.find((s) => !done.includes(s.id));
  const started = steps.some((s) => done.includes(s.id));
  if (!next) return <a className="button" href="#project">Start the project</a>;
  return started ? <Link className="button" href={next.href}>Continue: {next.title}</Link> : <a className="button" href="#first">Learn the 12 keywords</a>;
}

export function ProjectDone({ id }: { id: string }) {
  const isDone = useDone().includes(id);
  return <button type="button" className="button quiet" aria-pressed={isDone} onClick={() => toggleDone(id)}>{isDone ? "Project finished. Undo" : "I finished this project"}</button>;
}

"use client";
import Link from "next/link";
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
          <a className="map-stage" href={`#${stage.id}`}>{stage.title}</a>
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
  if (!next) return <Link className="button" href="/project/">Build the final project</Link>;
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

export function Finish({ slug, total, next }: { slug: string; total: number; next: { href: string; label: string } }) {
  const done = useDone();
  const isDone = done.includes(slug);
  return (
    <div className={`finish${isDone ? " is-done" : ""}`}>
      <div role="status">
        <p className="finish-title">{isDone ? "Module finished" : "Built it and passed the check?"}</p>
        <p>{isDone ? `That is ${done.length} of ${total}. Next up: ${next.label}.` : "Mark it as finished and its tile fills in on your map."}</p>
      </div>
      <div className="finish-actions">
        {isDone ? <Link className="button invert" href={next.href}>Continue</Link>
                : <button className="button" type="button" onClick={() => toggleDone(slug)}>Mark as finished</button>}
        {isDone ? <button className="text-button" type="button" onClick={() => toggleDone(slug)}>Undo</button>
                : <Link href={next.href}>Skip to {next.label}</Link>}
      </div>
    </div>
  );
}

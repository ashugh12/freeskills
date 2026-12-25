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

export function CompleteButton({ slug }: { slug: string }) {
  const isDone = useDone().includes(slug);
  return (
    <button className={isDone ? "button quiet" : "button"} type="button" aria-pressed={isDone} onClick={() => toggleDone(slug)}>
      {isDone ? "Finished. Undo" : "Mark as finished"}
    </button>
  );
}

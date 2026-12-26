"use client";
import { Mini } from "@/components/Mini";
import Link from "@/components/Go";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Mark } from "@/components/Mark";
import { Burst } from "@/components/Burst";
import { saveLastMap } from "@/lib/last-map";
import { toggleDone, useDone } from "@/lib/progress";
import type { Step } from "@/lib/steps";

export const isDone = (done: string[], id: string) => (id === "applied" ? done.some((d) => d.startsWith("platform/")) : done.includes(id));
const levels = ["Explorer", "Learner", "Practitioner", "Builder", "Ready to apply"];

/** A winding path: left to right, then right to left on the next row. */
function layout(count: number, columns: number, rowHeight: number) {
  const points = Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / columns);
    const place = i % columns;
    const column = row % 2 ? columns - 1 - place : place;
    return { x: ((column + 0.5) / columns) * 100, y: row * rowHeight + 40, row };
  });
  const lines = points.slice(1).map((to, i) => {
    const from = points[i];
    if (from.row === to.row) return `M${from.x} ${from.y}L${to.x} ${to.y}`;
    const bulge = from.x + (from.x > 50 ? 1 : -1) * (columns === 4 ? 13 : 29);
    return `M${from.x} ${from.y}C${bulge} ${from.y} ${bulge} ${to.y} ${to.x} ${to.y}`;
  });
  return { points, lines, height: points[count - 1].row * rowHeight + 140 };
}

export function QuestMap({ mapId, steps, color, remember = true }: { mapId: string; steps: Step[]; color?: string; remember?: boolean }) {
  const [open, setOpen] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (remember) saveLastMap(mapId); }, [mapId, remember]);
  function show(i: number) { setOpen(i); setCelebrate(false); if (!sheet.current?.open) sheet.current?.showModal(); }
  const done = useDone();
  const count = steps.filter((s) => isDone(done, s.id)).length;
  const next = steps.findIndex((s) => !isDone(done, s.id));
  const target = next < 0 ? steps.length - 1 : next;

  // The marker starts where it was on the last visit, then walks to the current step.
  const [at, setAt] = useState(0);
  useEffect(() => {
    const key = `freeskills-map:${mapId}`;
    let start = 0;
    try { start = Math.min(Number(sessionStorage.getItem(key)) || 0, steps.length - 1); } catch { /* storage is blocked */ }
    const first = setTimeout(() => setAt(start), 0);
    const walk = setTimeout(() => {
      setAt(target);
      try { sessionStorage.setItem(key, String(target)); } catch { /* storage is blocked */ }
    }, 700);
    return () => { clearTimeout(first); clearTimeout(walk); };
  }, [mapId, target, steps.length]);

  const wide = layout(steps.length, 4, 168);
  const narrow = layout(steps.length, 2, 152);
  const place = (i: number) => ({
    "--x": `${wide.points[i].x}%`, "--y": `${wide.points[i].y}px`, "--mx": `${narrow.points[i].x}%`, "--my": `${narrow.points[i].y}px`,
  }) as CSSProperties;
  const level = levels[count === steps.length ? 4 : Math.min(3, Math.floor((count / steps.length) * 4))];

  return (
    <div className="quest" style={{ "--accent": color ?? "var(--ink)" } as CSSProperties}>
      <div className="quest-top">
        <p aria-live="polite"><b>{level}</b>{count} of {steps.length} steps done</p>
        <div className="quest-bar" aria-hidden="true"><i style={{ width: `${(count / steps.length) * 100}%` }} /></div>
      </div>
      <div className="quest-area" style={{ "--h": `${wide.height}px`, "--mh": `${narrow.height}px` } as CSSProperties}>
        {[["wide", wide] as const, ["narrow", narrow] as const].map(([name, l]) => (
          <svg key={name} className={`quest-path ${name}`} viewBox={`0 0 100 ${l.height}`} preserveAspectRatio="none" aria-hidden="true">
            {l.lines.map((d, i) => <path key={d} d={d} className={isDone(done, steps[i].id) ? "walked" : ""} />)}
          </svg>
        ))}
        <span className="quest-marker" style={place(at)} aria-hidden="true"><Mark size={34} /></span>
        <ol>
          {steps.map((s, i) => {
            const state = isDone(done, s.id) ? "done" : i === next ? "next" : "";
            return (
              <li key={s.id} className={state} style={{ ...place(i), "--i": i } as CSSProperties}>
                <button type="button" aria-haspopup="dialog" aria-current={state === "next" ? "step" : undefined} onClick={() => show(i)}>
                  <span className="quest-tile">{state === "done" ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg> : i + 1}</span>
                  <strong>{s.title}</strong>
                  {state === "done" && <span className="sr-only">, done</span>}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <Sheet sheet={sheet} step={steps[open]} number={open + 1} total={steps.length} done={isDone(done, steps[open].id)} celebrate={celebrate}
        onToggle={() => { setCelebrate(!isDone(done, steps[open].id)); toggleDone(steps[open].id); }}
        onNext={open < steps.length - 1 ? () => show(open + 1) : undefined} />
    </div>
  );
}

/** Slides in beside the map, so a learner can look at a step without leaving. */
function Sheet({ sheet, step, number, total, done, celebrate, onToggle, onNext }: {
  sheet: React.RefObject<HTMLDialogElement | null>; step: Step; number: number; total: number; done: boolean; celebrate: boolean;
  onToggle: () => void; onNext?: () => void;
}) {
  const close = () => sheet.current?.close();
  return (
    <dialog ref={sheet} className="sheet" aria-labelledby="sheet-title" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="sheet-body" key={step.id}>
        <div className="sheet-top"><span>Step {number} of {total}</span><button type="button" onClick={close}>Close</button></div>
        <h3 id="sheet-title">{step.title}</h3>
        <p><mark>{step.hint}</mark></p>
        <ul>{step.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <div className="sheet-actions">
          {step.href && <Link className="button" href={step.href} onClick={close}>{done ? "Open it again" : step.action}</Link>}
          {step.id !== "applied" && <button type="button" className="button quiet" aria-pressed={done} onClick={onToggle}>{done ? "Done. Undo" : step.href ? "I know this already" : step.action}</button>}
          {celebrate && done && <Burst />}
        </div>
        {onNext && <Mini icon="next" onClick={onNext}>Look at the next step</Mini>}
      </div>
    </dialog>
  );
}

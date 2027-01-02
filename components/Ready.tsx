"use client";
import { useState } from "react";
import { CopyLine } from "@/components/PromptBits";
import type { Check } from "@/content/ready";
import { toggleDone, useDone } from "@/lib/progress";

/** One group at a time. Every point opens to its prompt, how to prove it, and when to leave it out. */
export function Ready({ checks, groups }: { checks: Check[]; groups: string[] }) {
  const [on, setOn] = useState(groups[0]), done = useDone(), id = (c: Check) => `ready/${c.id}`, n = checks.filter((c) => done.includes(id(c))).length;
  return (
    <>
      <div className="chips" role="group" aria-label="Part">{groups.map((x) => { const all = checks.filter((c) => c.group === x), ok = all.filter((c) => done.includes(id(c))).length; return <button key={x} type="button" aria-pressed={on === x} onClick={() => setOn(x)}>{x}{ok > 0 && <small>{ok} of {all.length}</small>}</button>; })}</div>
      <p className="methods-count" role="status">{n ? `${n} of ${checks.length} done or not needed` : `${checks.length} points. You will not need all of them`}</p>
      {groups.map((x) => <section key={x} className="about-more quick basics-ask ready-list" hidden={on !== x} aria-label={x}>{checks.filter((c) => c.group === x).map((c) => <details key={c.id} data-done={done.includes(id(c)) || undefined}>
        <summary><span><small>{c.hurts}</small>{c.name}</span></summary>
        <div><p className="ready-prompt">{c.prompt}</p><CopyLine text={c.prompt} label="Copy prompt" />
          <dl><div><dt>It works when</dt><dd>{c.prove}</dd></div><div><dt>Leave it out when</dt><dd>{c.skip}</dd></div></dl>
          <label className="ready-tick"><input type="checkbox" checked={done.includes(id(c))} onChange={() => toggleDone(id(c))} />Done, or not needed</label></div>
      </details>)}</section>)}
    </>
  );
}

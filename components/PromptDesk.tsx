"use client";
import { useMemo, useState } from "react";
import { Preview } from "@/components/Preview";
import { PromptDo } from "@/components/PromptBits";
import { fill, type Prompt } from "@/content/prompts";

/** One finished prompt. What people type here is theirs alone. After a refresh, the original is back. */
export function PromptDesk({ p }: { p: Prompt }) {
  const [own, setOwn] = useState<Record<string, string>>({}), [text, setText] = useState<string | null>(null);
  const made = useMemo(() => fill(p, own), [p, own]), now = text ?? made, changed = text !== null || Object.values(own).some(Boolean);
  return (
    <div className="pd">
      <div className="pd-see"><Preview id={p.id} name={p.name} own={own} big /><p className="fine">We drew this in code, following the prompt. It shows your words. The AI you use draws its own version.</p></div>
      <div className="pd-write">
        {text === null ? <>
          <h2>Put in your words</h2>
          <div className="pd-blanks">{p.blanks.map(([n, ex]) => <label key={n}><span>{n[0].toUpperCase() + n.slice(1)}</span><input value={own[n] ?? ""} placeholder={ex} maxLength={160} autoComplete="off" onChange={(e) => setOwn({ ...own, [n]: e.target.value })} /></label>)}</div>
        </> : <h2>Change anything</h2>}
        <div className="pd-text">{text === null
          ? <pre tabIndex={0} aria-label="The prompt">{p.text.split(/(\{[^{}\n]+\})/).map((x, i) => { const n = x.slice(1, -1), b = i % 2 ? p.blanks.find(([m]) => m === n) : undefined; return b ? <mark key={i} data-own={!!own[n]?.trim() || undefined}>{own[n]?.trim() || b[1]}</mark> : x; })}</pre>
          : <textarea aria-label="The prompt" value={text} rows={18} onChange={(e) => setText(e.target.value)} />}</div>
        <PromptDo text={now} name={p.name} from={p.id}>
          {text === null && <button type="button" className="button quiet" onClick={() => setText(made)}>Edit the text</button>}
          {changed && <button type="button" className="fx-act" onClick={() => { setOwn({}); setText(null); }}>Back to the original</button>}
        </PromptDo>
      </div>
    </div>
  );
}

"use client";
import { useMemo, useState } from "react";
import { EffectFilm } from "@/components/EffectFilm";
import { Preview } from "@/components/Preview";
import { PromptDo } from "@/components/PromptBits";
import { fill } from "@/lib/fill";

type Props = { id: string; name: string; text: string; blanks: [name: string, example: string][]; /** Effects have a film with our example words. Finished prompts draw the visitor's words. */ film?: boolean; /** Something else to look at, in place of a film. */ see?: React.ReactNode; note?: string; children?: React.ReactNode };
/** One whole prompt. What people type here is theirs alone. After a refresh, the original is back. */
export function PromptDesk({ id, name, text: base, blanks, film, see, note, children }: Props) {
  const [own, setOwn] = useState<Record<string, string>>({}), [text, setText] = useState<string | null>(null);
  const made = useMemo(() => fill({ text: base, blanks }, own), [base, blanks, own]), now = text ?? made, changed = text !== null || Object.values(own).some(Boolean);
  return (
    <div className="pd">
      <div className="pd-see">{see ?? (film ? <EffectFilm id={id} name={name} big now /> : <Preview id={id} name={name} own={own} big />)}{note && <p className="fine">{note}</p>}{children}</div>
      <div className="pd-write">
        {text === null ? <>
          <h2>Put in your words</h2>
          <div className="pd-blanks">{blanks.map(([n, ex]) => <label key={n}><span>{n[0].toUpperCase() + n.slice(1)}</span><input value={own[n] ?? ""} placeholder={ex} maxLength={160} autoComplete="off" onChange={(e) => setOwn({ ...own, [n]: e.target.value })} /></label>)}</div>
        </> : <h2>Change anything</h2>}
        <div className="pd-text">{text === null
          ? <pre tabIndex={0} aria-label="The prompt">{base.split(/(\{[^{}\n]+\})/).map((x, i) => { const n = x.slice(1, -1), b = i % 2 ? blanks.find(([m]) => m === n) : undefined; return b ? <mark key={i} data-own={!!own[n]?.trim() || undefined}>{own[n]?.trim() || b[1]}</mark> : x; })}</pre>
          : <textarea aria-label="The prompt" value={text} rows={18} onChange={(e) => setText(e.target.value)} />}</div>
        <PromptDo text={now} name={name} from={id}>
          {text === null && <button type="button" className="button quiet" onClick={() => setText(made)}>Edit the text</button>}
          {changed && <button type="button" className="fx-act" onClick={() => { setOwn({}); setText(null); }}>Back to the original</button>}
        </PromptDo>
      </div>
    </div>
  );
}

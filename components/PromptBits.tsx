"use client";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/Go";
import { useCopy } from "@/components/CopyBox";
import { countEvent } from "@/lib/count";
import { changeMine, dropMine, putBack, saveMine, useMine, type Mine } from "@/lib/my-prompts";

/** Copy and Save my copy, under every prompt. */
export function PromptDo({ text, name, from, children }: { text: string; name: string; from: string; children?: React.ReactNode }) {
  const { copy, word } = useCopy(), [saved, setSaved] = useState<"" | "yes" | "no">("");
  useEffect(() => { const t = setTimeout(() => setSaved(""), 0); return () => clearTimeout(t); }, [text]);
  return (
    <div className="pd-do">
      <button type="button" className="button" aria-live="polite" onClick={() => { void copy(text); countEvent(`prompt/${from}/copy`); }}>{word === "Copy" ? "Copy prompt" : word}</button>
      <button type="button" className="button quiet" onClick={() => { setSaved(saveMine({ name, from, text }) ? "yes" : "no"); countEvent(`prompt/${from}/save`); }}>{saved === "yes" ? "Saved" : "Save my copy"}</button>
      {children}
      <p role="status">{saved === "yes" ? <>It is in <Link href="/prompts/#mine">My copies</Link>, in this browser.</> : saved === "no" ? "This browser does not let us save. Copy it instead." : ""}</p>
    </div>
  );
}
export function CopyLine({ text, label = "Copy" }: { text: string; label?: string }) { const { copy, word } = useCopy(); return <button type="button" className="fx-act" aria-live="polite" onClick={() => void copy(text)}>{word === "Copy" ? label : word}</button>; }

function One({ m, onDrop }: { m: Mine; onDrop: (m: Mine) => void }) {
  const [text, setText] = useState(m.text), wait = useRef<ReturnType<typeof setTimeout>>(undefined), { copy, word } = useCopy();
  return (
    <li><details><summary>{m.name}<small>{new Date(m.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</small></summary>
      <textarea aria-label={`Text of ${m.name}`} value={text} rows={10} onChange={(e) => { const v = e.target.value; setText(v); clearTimeout(wait.current); wait.current = setTimeout(() => changeMine(m.id, v), 300); }} />
      <div className="pd-do"><button type="button" className="button" aria-live="polite" onClick={() => void copy(text)}>{word === "Copy" ? "Copy prompt" : word}</button><button type="button" className="button quiet" onClick={() => onDrop(m)}>Delete</button></div>
    </details></li>
  );
}
/** Shown only to people who saved something. */
export function MyCopies() {
  const mine = useMine(), [gone, setGone] = useState<Mine | null>(null);
  if (!mine.length && !gone) return null;
  return (
    <section id="mine" aria-labelledby="mine-title" className="pl-mine"><h2 id="mine-title">My copies</h2><p className="muted">Only in this browser. Changes are saved while you type.</p>
      <ul>{mine.map((m) => <One key={m.id} m={m} onDrop={(x) => { dropMine(x.id); setGone(x); }} />)}</ul>
      <p role="status">{gone && <>{gone.name} is deleted. <button type="button" className="fx-act" onClick={() => { putBack(gone); setGone(null); }}>Undo</button></>}</p>
    </section>
  );
}

"use client";
import { useState } from "react";
import type { Prompt } from "@/content/types";

const tools = [["ChatGPT", "https://chatgpt.com/"], ["Claude", "https://claude.ai/new"], ["Gemini", "https://gemini.google.com/app"]];

/** Students fill in their own details, copy the finished prompt and use it in any AI tool. Nothing leaves this page. */
export function PromptBuilder({ prompt }: { prompt: Prompt }) {
  const [values, setValues] = useState<Record<string, string>>(Object.fromEntries(prompt.fields.map((f) => [f.id, f.value])));
  const [copied, setCopied] = useState("");
  const parts = prompt.template.split(/\{(\w+)\}/);
  const filled = (id: string) => values[id].trim() || "…";
  const copy = async (text: string, name: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(name); } catch { setCopied("no"); }
    setTimeout(() => setCopied(""), 2200);
  };
  return (
    <div className="maker">
      <p>{prompt.intro}</p>
      <div className="maker-grid">
        <form onSubmit={(e) => e.preventDefault()}>
          {prompt.fields.map((f) => (
            <label key={f.id}>
              <span>{f.label}</span>
              <textarea rows={Math.min(10, values[f.id].split("\n").reduce((n, l) => n + Math.max(1, Math.ceil(l.length / 34)), 0))} value={values[f.id]} onChange={(e) => setValues({ ...values, [f.id]: e.target.value })} />
            </label>
          ))}
        </form>
        <div className="maker-out">
          <h3>Your prompt</h3>
          <p>{parts.map((p, i) => (i % 2 ? <mark key={i}>{filled(p)}</mark> : p))}</p>
          <button type="button" className="button" onClick={() => copy(parts.map((p, i) => (i % 2 ? filled(p) : p)).join(""), "prompt")}>{copied === "prompt" ? "Copied" : "Copy prompt"}</button>
        </div>
      </div>
      <p className="maker-tools" role="status">
        {copied === "no" ? "Copying is blocked here. Select the text and copy it." : <>{copied === "prompt" ? "Now paste it into" : "Then open"} {tools.map(([name, url], i) => <span key={name}>{i === 2 ? " or " : i ? ", " : ""}<a href={url} target="_blank" rel="noopener noreferrer">{name}<span className="sr-only"> (opens in a new tab)</span></a></span>)}.</>}
      </p>
      <h3>Then reply with</h3>
      <ul className="maker-then">
        {prompt.then.map((t) => <li key={t}><button type="button" onClick={() => copy(t, t)}><span>{t}</span><i>{copied === t ? "Copied" : "Copy"}</i></button></li>)}
      </ul>
      {prompt.check && <details className="maker-check"><summary>Check the AI&rsquo;s answer</summary><p>{prompt.check}</p></details>}
    </div>
  );
}

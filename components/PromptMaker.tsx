"use client";
import { useEffect, useMemo, useState } from "react";
import { EffectFilm } from "@/components/EffectFilm";
import { PromptDo } from "@/components/PromptBits";
import { flat } from "@/lib/job-filter";
import { buildPrompt, jobs, MOST, type JobId, type Picked } from "@/lib/prompt-build";

export type BuildWord = Picked & { id: string; group: string; means: string; fx?: boolean };
type Props = { slug: string; name: string; role: string; job: string; about: string; words: BuildWord[]; starters: string[]; limits: string[]; check: string[]; make?: boolean };
/** Builds one clear prompt from four parts. Nothing leaves the browser. */
export function PromptMaker({ slug, name, role, job, about, words, starters, limits, check, make }: Props) {
  const [kind, setKind] = useState<JobId>(make ? "make" : "explain"), [need, setNeed] = useState(""), [know, setKnow] = useState(""), [on, setOn] = useState<string[]>([]), [find, setFind] = useState(""), [group, setGroup] = useState("");
  const [lim, setLim] = useState<string[]>(limits.slice(0, 2)), [mine, setMine] = useState(""), [chk, setChk] = useState<string[]>(check.slice(0, 2)), [look, setLook] = useState(""), [text, setText] = useState<string | null>(null);
  useEffect(() => { const t = setTimeout(() => { const w = (new URLSearchParams(location.search).get("with") ?? "").split(",").filter((x) => words.some((y) => y.id === x)); if (w.length) { setOn([...new Set(w)].slice(0, MOST)); setLook(w[0]); } }, 0); return () => clearTimeout(t); }, [words]);
  const byId = useMemo(() => new Map(words.map((w) => [w.id, w])), [words]), q = flat(find.trim()), groups = [...new Set(words.map((w) => w.group))];
  const shown = q ? words.filter((w) => flat(`${w.name} ${w.means}`).includes(q)).slice(0, 40) : group ? words.filter((w) => w.group === group) : starters.map((s) => byId.get(s)!).filter(Boolean);
  const made = buildPrompt(kind, { role, job: need, about: know, words: on.map((id) => byId.get(id)!), limits: [...lim, ...(mine.trim() ? [mine.trim()] : [])], check: chk }), now = text ?? made, seen = byId.get(look);
  const flip = (list: string[], set: (l: string[]) => void, x: string) => set(list.includes(x) ? list.filter((y) => y !== x) : [...list, x]);
  const pick = (id: string) => { setLook(id); if (on.includes(id)) setOn(on.filter((x) => x !== id)); else if (on.length < MOST) setOn([...on, id]); };
  return (
    <div className="pb">
      <div className="pb-form">
        <fieldset><legend>What should the AI do?</legend><div className="pb-pills">{jobs.map((j) => <button key={j.id} type="button" className="pill" aria-pressed={kind === j.id} onClick={() => setKind(j.id)}>{j.name}</button>)}</div></fieldset>
        <label className="pb-field"><span>What do you need?</span><textarea rows={2} value={need} placeholder={job} maxLength={600} onChange={(e) => setNeed(e.target.value)} /></label>
        <label className="pb-field"><span>What should it know? <small>You can skip this</small></span><textarea rows={3} value={know} placeholder={about} maxLength={3000} onChange={(e) => setKnow(e.target.value)} /></label>
        <fieldset><legend>Choose your words <small>{on.length} of {MOST}</small></legend>
          <p className="muted">{on.length >= MOST ? "That is enough. Too many words make an AI forget the first ones. Take one out to add another." : "Three to six work best. Tap one to see what it means."}</p>
          <label className="pb-find"><span className="sr-only">Find a word</span><input type="search" value={find} placeholder={`Find one of ${words.length} words`} autoComplete="off" onChange={(e) => setFind(e.target.value)} /></label>
          <div className="pb-groups"><button type="button" className="pb-group" aria-pressed={!q && !group} onClick={() => { setGroup(""); setFind(""); }}>Good to begin with</button>{groups.map((g) => <button key={g} type="button" className="pb-group" aria-pressed={!q && group === g} onClick={() => { setGroup(g); setFind(""); }}>{g}</button>)}</div>
          <div className="pb-pills pb-words">{shown.map((w) => <button key={w.id} type="button" className="pill" aria-pressed={on.includes(w.id)} aria-disabled={(!on.includes(w.id) && on.length >= MOST) || undefined} onClick={() => pick(w.id)}>{w.name}</button>)}{!shown.length && <p>No word matches. Try a shorter one.</p>}</div>
          {seen && <div className="pb-look" data-fx={seen.fx || undefined} role="status">{seen.fx && <EffectFilm key={seen.id} id={seen.id} name={seen.name} big />}<p><b>{seen.name}</b> {seen.means}</p></div>}
          {on.length > 0 && <ul className="pb-on" aria-label="Your words">{on.map((id) => <li key={id}><button type="button" onClick={() => setOn(on.filter((x) => x !== id))}>{byId.get(id)!.name}<span className="sr-only">, take it out</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg></button></li>)}</ul>}
        </fieldset>
        <fieldset><legend>Limits</legend><div className="pb-checks">{limits.map((x) => <label key={x}><input type="checkbox" checked={lim.includes(x)} onChange={() => flip(lim, setLim, x)} />{x}</label>)}</div><label className="pb-field pb-own"><span className="sr-only">Your own limit</span><input value={mine} placeholder="Your own limit" maxLength={200} onChange={(e) => setMine(e.target.value)} /></label></fieldset>
        <fieldset><legend>What should it check before it answers?</legend><div className="pb-checks">{check.map((x) => <label key={x}><input type="checkbox" checked={chk.includes(x)} onChange={() => flip(chk, setChk, x)} />{x}</label>)}</div></fieldset>
      </div>
      <div className="pb-out"><h2>Your prompt</h2>
        {text === null ? <pre tabIndex={0} aria-label="Your prompt">{made.split(/(\{[^{}\n]+\})/).map((x, i) => (i % 2 ? <mark key={i}>{x.slice(1, -1)}</mark> : x))}</pre> : <textarea aria-label="Your prompt" value={text} rows={18} onChange={(e) => setText(e.target.value)} />}
        <PromptDo text={now} name={need.trim().slice(0, 60) || `${name} prompt`} from={`build-${slug}`}>{text === null ? <button type="button" className="button quiet" onClick={() => setText(made)}>Edit the text</button> : <button type="button" className="fx-act" onClick={() => setText(null)}>Back to the built one</button>}</PromptDo>
      </div>
    </div>
  );
}

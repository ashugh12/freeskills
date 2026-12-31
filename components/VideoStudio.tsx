"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useCopy } from "@/components/CopyBox";
import { FilmThumb } from "@/components/FilmThumb";
import { countEvent } from "@/lib/count";
import { check } from "@/lib/studio/check";
import { colours, slotAt } from "@/lib/studio/film";
import { pack, unpack } from "@/lib/studio/link";
import { createPlayer, type Player } from "@/lib/studio/player";
import { recipes } from "@/lib/studio/recipes";
import { moduleOf, modules } from "@/lib/studio/scenes";
import type { Colour, FilmPlan, Music, Shape, Value } from "@/lib/studio/types";
import { calm } from "@/lib/use-watch";

const example = (id: string): FilmPlan => { const m = moduleOf(id)!; return check({ title: m.name, shape: "wide", colour: "violet", music: "pulse", scenes: [{ use: id, ...Object.fromEntries(Object.entries(m.fields).map(([k, f]) => [k, f.example])) }] }).plan!; };
const singles = modules.map((m) => ({ m, plan: example(m.id) })), films = recipes.map((r) => ({ r, plan: check(r.plan).plan! }));
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const names = { colour: { violet: "Violet", coral: "Coral", blue: "Blue", green: "Green", ink: "Black" }, shape: { wide: "Wide", tall: "Tall", square: "Square" }, music: { pulse: "Steady", soft: "Soft", drive: "Fast", none: "None" } } as const;

/** Watch a film, see how each scene is made, change the words, and save it. Everything stays in this browser. */
export function VideoStudio() {
  const [plan, setPlan] = useState<FilmPlan>(films[0].plan), [sec, setSec] = useState(0), [on, setOn] = useState(false), [loud, setLoud] = useState(true), [edit, setEdit] = useState(false), [note, setNote] = useState(""), [saving, setSaving] = useState<number | null>(null), { copy, word } = useCopy();
  const canvas = useRef<HTMLCanvasElement>(null), player = useRef<Player | null>(null), first = useRef(plan), stop = useRef<AbortController | null>(null), top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const p = (player.current = createPlayer(canvas.current!, first.current, (s, x) => { setSec(s); setOn(x); })); let gone = false;
    const show = async () => { await Promise.allSettled([document.fonts.load('700 40px "Instrument Sans Variable"'), document.fonts.load('italic 400 40px "Instrument Serif"')]); if (gone) return; const code = /[#&]p=([\w-]+)/.exec(location.hash)?.[1]; if (code) { try { const v = check(await unpack(code)); if (gone) return; if (!v.plan) throw new Error(); setPlan(v.plan); p.load(v.plan, 0); setNote(""); } catch { if (!gone) setNote("This link is not complete. Copy the whole link again, or start with one of the films below."); } } p.seek(Math.min(1.6, p.film.seconds / 3)); };
    void show(); addEventListener("hashchange", show); return () => { gone = true; removeEventListener("hashchange", show); p.close(); stop.current?.abort(); };
  }, []);
  const use = useCallback((p: FilmPlan, at = 0, go = false) => { setPlan(p); player.current?.load(p, at); setNote(""); if (go) { top.current?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" }); if (!calm()) player.current?.play(); } }, []);
  const film = player.current?.film, slot = useMemo(() => (film && film.plan === plan ? slotAt(film, sec) : null), [film, plan, sec]), i = slot?.i ?? 0, m = moduleOf(plan.scenes[i]?.use ?? plan.scenes[0].use)!;
  const change = (next: FilmPlan) => { const v = check(next); setPlan(next); if (v.plan) { player.current?.load({ ...v.plan, scenes: next.scenes.map((s, k) => ({ ...s, ...v.plan!.scenes[k] })) } as FilmPlan, Math.min(sec, player.current.film.seconds)); player.current!.film.plan = next; setNote(""); } else setNote(v.errors[0].replace(/^scene \d+ \([\w-]+\): /, "")); };
  const field = (k: string, v: Value) => change({ ...plan, scenes: plan.scenes.map((s, n) => (n === i ? { ...s, [k]: v } : s)) });
  const link = async () => { const v = check(plan).plan; if (v) { await copy(`${location.origin}${location.pathname}#p=${await pack(v)}`); countEvent("video/link"); } };
  const save = async () => {
    const v = check(plan).plan; if (!v) return; player.current?.pause(); stop.current = new AbortController(); setSaving(0); setNote(""); countEvent("video/save");
    try { const { saveFilm } = await import("@/lib/studio/save"), { file, end } = await saveFilm(v, setSaving, stop.current.signal), a = document.createElement("a"), url = URL.createObjectURL(file); a.href = url; a.download = `${v.title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "film"}.${end}`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 60_000); setNote(`Saved as ${a.download}. It is ${(file.size / 1e6).toFixed(1)} MB.`); }
    catch (e) { setNote(e instanceof DOMException && e.name === "AbortError" ? "Stopped. Nothing was saved." : e instanceof Error ? e.message : "The video could not be saved. Try again."); } finally { setSaving(null); }
  };
  const long = film?.seconds ?? 0;
  return (
    <>
      <div className="vs" ref={top}>
        <div className="vs-see"><div className="vs-screen" data-shape={plan.shape}><canvas ref={canvas} role="img" aria-label={`Film: ${plan.title}`} onClick={() => (on ? player.current?.pause() : player.current?.play())} /></div>
          <div className="vs-row"><button type="button" className="vs-play" aria-label={on ? "Pause" : "Play"} onClick={() => (on ? player.current?.pause() : player.current?.play())}><svg viewBox="0 0 24 24" aria-hidden="true">{on ? <path d="M6 5h4v14H6zM14 5h4v14h-4z" /> : <path d="M7 4.5v15l12-7.5z" />}</svg></button>
            <input type="range" min={0} max={long} step={0.01} value={sec} aria-label="Moment" aria-valuetext={`${clock(sec)} of ${clock(long)}`} onChange={(e) => player.current?.seek(Number(e.target.value))} /><span>{clock(sec)} / {clock(long)}</span>
            <button type="button" className="vs-sound" aria-pressed={loud} onClick={() => { setLoud(!loud); player.current?.sound(!loud); }}>{loud ? "Sound on" : "Sound off"}</button></div>
          <div className="vs-do">{saving === null ? <button type="button" className="button" onClick={() => void save()}>Save the video</button> : <button type="button" className="button" onClick={() => stop.current?.abort()}>Stop. {Math.round(saving * 100)}% ready</button>}<button type="button" className="button quiet" aria-live="polite" onClick={() => void link()}>{word === "Copy" ? "Copy the link" : word}</button><button type="button" className="button quiet" aria-expanded={edit} onClick={() => { setEdit(!edit); if (!edit && film) { player.current?.pause(); player.current?.seek((film.slots[i].from + film.slots[i].beats * 0.8) * film.beat); } }}>{edit ? "Close the words" : "Change the words"}</button></div>
          <p className="vs-note" role="status">{note}</p></div>
        <div className="vs-now">
          <ol className="vs-steps" aria-label="Scenes">{plan.scenes.map((s, n) => <li key={n}><button type="button" aria-current={n === i ? "true" : undefined} aria-label={`Scene ${n + 1}: ${moduleOf(s.use)!.name}`} onClick={() => film && player.current?.seek((film.slots[n].from + (edit ? film.slots[n].beats * 0.8 : 0.02)) * film.beat)}>{n + 1}</button></li>)}</ol>
          <h2>{m.name}</h2><p>{m.line}</p>
          {edit ? <div className="vs-edit">{Object.entries(m.fields).map(([k, f]) => { const v = plan.scenes[i][k], id = `f-${k}`; return <label key={`${i}-${k}`} htmlFor={id}><span>{f.about.replace(/ Put stars.*$/, "").replace(/\. Stars.*$/, "")}</span>{f.kind === "list" ? <textarea id={id} rows={Math.min(6, (v as string[] | undefined)?.length ?? 3)} value={((v as string[]) ?? []).join("\n")} onChange={(e) => field(k, e.target.value.split("\n"))} /> : <input id={id} type={f.kind === "number" ? "number" : "text"} value={(v as string | number) ?? ""} onChange={(e) => field(k, f.kind === "number" ? Number(e.target.value) : e.target.value)} />}</label>; })}<p className="fine">One line for each item. Words between *stars* lean.</p>
              {(["colour", "shape", "music"] as const).map((k) => <fieldset key={k}><legend>{k[0].toUpperCase() + k.slice(1)}</legend>{Object.entries(names[k]).map(([v, n]) => <button key={v} type="button" className="pill" aria-pressed={plan[k] === v} onClick={() => change({ ...plan, [k]: v as Colour & Shape & Music })}>{n}</button>)}</fieldset>)}</div>
            : <><h3>How it is made</h3><ul>{m.how.map((h) => <li key={h}>{h}</li>)}</ul><h3>Why it works</h3><p>{m.why}</p></>}
        </div>
      </div>
      <section aria-labelledby="films"><h2 id="films">Start with one of these</h2><p className="muted">Whole films with sound. Choose one and put in your own words.</p><ul className="vs-films">{films.map(({ r, plan: p }) => <li key={r.id} data-card data-shape={p.shape}><button type="button" onClick={() => use(p, 0, true)}><FilmThumb plan={p} still={{ launch: 9, "from-zero": 2, "find-it": 4, "what-it-does": 8, "one-point": 6, "made-by-hand": 2 }[r.id] ?? 2} name={r.name} /><strong>{r.name}</strong><span>{r.use}</span></button></li>)}</ul></section>
      <section aria-labelledby="scenes"><h2 id="scenes">Every scene, taken apart</h2><p className="muted">{modules.length} building blocks. Choose one to see how it is made.</p><ul className="vs-films vs-small">{singles.map(({ m: x, plan: p }) => <li key={x.id} data-card><button type="button" onClick={() => use(p, 0, true)}><FilmThumb plan={p} still={x.id === "still-mark" ? 3.6 : x.id === "arc-word" ? 1.4 : x.beats[1] * 0.5 * 0.88} name={x.name} /><strong>{x.name}</strong></button></li>)}</ul></section>
    </>
  );
}

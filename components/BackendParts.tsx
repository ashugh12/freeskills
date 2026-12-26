"use client";
import { dot } from "@/lib/pieces";
import { Mini } from "@/components/Mini";
import { Away } from "@/components/Away";
import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { useCopy } from "@/components/CopyBox";
import { Icon, PromptLab } from "@/components/FrontendParts";
import { Qube } from "@/components/Qube";
import { openRead } from "@/components/Reader";
import { blanks, hours, langs, levels, steps, teacher } from "@/content/backend/build";
import type { cases as Cases, far as Far, shelves as ShelvesData, talks as TalksData, videos as VideosData } from "@/content/backend/tools";

const Out = ({ url, children }: { url: string; children: React.ReactNode }) => <a href={url} target="_blank" rel="noopener noreferrer">{children}<Away url={url} /></a>;

/* The language is chosen once and used on the whole page. */
const KEY = "freeskills-lang", CHANGED = "freeskills-lang-changed";
let memory = "";
const read = () => { try { return localStorage.getItem(KEY) || memory; } catch { return memory; } };
const watch = (f: () => void) => { addEventListener(CHANGED, f); addEventListener("storage", f); return () => { removeEventListener(CHANGED, f); removeEventListener("storage", f); }; };
const useLang = () => { const id = useSyncExternalStore(watch, read, () => ""); return langs.find((l) => l.id === id) ?? langs[0]; };
const setLang = (id: string) => { memory = id; try { localStorage.setItem(KEY, id); } catch {} dispatchEvent(new Event(CHANGED)); };
const LangPick = () => { const now = useLang(); return <div className="langs" role="group" aria-label="Language">{langs.map((l) => <button key={l.id} type="button" className="pill" aria-pressed={l.id === now.id} onClick={() => setLang(l.id)}>{l.name}</button>)}</div>; };

/** One long prompt that turns an AI into a backend teacher. */
export function Teacher() {
  const lang = useLang(), { copy, word } = useCopy();
  const [level, setLevel] = useState<string>("some"), [time, setTime] = useState<number>(2), [open, setOpen] = useState(false);
  const text = teacher(lang, levels.find((l) => l.id === level)!.text, time);
  return (
    <section className="teacher" aria-labelledby="teacher">
      <h2 id="teacher">One prompt. Your own backend teacher.</h2>
      <LangPick />
      <div className="teacher-pick">
        <label><span>Where are you now?</span><select value={level} onChange={(e) => setLevel(e.target.value)}>{levels.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
        <label><span>Hours a day</span><select value={time} onChange={(e) => setTime(+e.target.value)}>{hours.map((h) => <option key={h} value={h}>{h}</option>)}</select></label>
      </div>
      <button type="button" className="teacher-go" onClick={() => copy(text)} aria-live="polite"><span>{word === "Copied" ? "Copied. Now paste it" : word === "Copy" ? "Copy the teacher" : word}<small>Into Claude, ChatGPT or Gemini</small></span></button>
      <p className="teacher-what">16 stages, from one request to a million a second. It breaks your project on purpose, and you repair it. <Mini icon="eye" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Hide the prompt" : "Read the prompt"}</Mini></p>
      {open && <pre tabIndex={0}>{text}</pre>}
    </section>
  );
}

/** For people who do not want Python: what to take in place of the third course. */
export function OtherLang() {
  const l = useLang();
  return (
    <div className="otherlang">
      <h3>Another language? Swap number 3.</h3>
      <p>The ideas are the same in all of them. {l.why}</p>
      <LangPick />
      <ul><li><Out url={l.course[1]}>{l.course[0]}</Out><span>{l.course[2]}</span></li><li><Out url={l.docs[1]}>{l.docs[0]}</Out><span>Official guide</span></li></ul>
    </div>
  );
}
export const BackendLab = () => { const l = useLang(); return <PromptLab blanks={blanks} steps={steps} given={{ stack: l.stack }} />; };

/** Two or more programs talk. The messages travel one after another. */
export function Talks({ talks }: { talks: typeof TalksData }) {
  const [id, setId] = useState(talks[0].id), [n, setN] = useState(0), t = talks.find((x) => x.id === id)!, fan = t.id === "pubsub";
  useEffect(() => { const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, last = t.play.length; const timer = setInterval(() => setN((x) => (calm ? last : x > last ? 0 : x + 1)), calm ? 50 : 1250); return () => clearInterval(timer); }, [t]);
  const spot = (i: number) => ((i + 0.5) / t.actors.length) * 100;
  return (
    <div className="talks">
      <div role="group" aria-label="Ways to talk">{talks.map((x) => <button key={x.id} type="button" className="pill" aria-pressed={x.id === id} onClick={() => { setId(x.id); setN(0); }}>{x.name}</button>)}</div>
      <h3>{t.name}</h3><p>{t.line}</p>
      <div className="talk-stage" role="img" aria-label={t.play.map(([a, b, w]) => `${t.actors[a]} to ${t.actors[b]}: ${w}`).join(". ")} style={{ "--n": t.actors.length } as CSSProperties}>
        <div className="talk-who">{t.actors.map((a) => <b key={a}>{a}</b>)}</div>
        <ol>{t.play.map(([a, b, w], i) => <li key={i} data-on={i < n} data-back={b < a} style={{ "--a": `${spot(a)}%`, "--w": `${Math.abs(spot(b) - spot(a))}%`, "--l": `${Math.min(spot(a), spot(b))}%` } as CSSProperties}><span>{w}</span></li>)}</ol>
      </div>
      <dl className="talk-when"><div><dt>Good for</dt><dd>{t.good}.</dd></div><div><dt>Wrong for</dt><dd>{t.bad}.</dd></div></dl>
      <p><Out url={t.url}>{t.more}</Out>{fan && " and see the queue beside it to feel the difference."}</p>
    </div>
  );
}

/** One fault at a time. Each clue opens after the last one, the way real work goes. */
export function Detective({ cases }: { cases: typeof Cases }) {
  const [at, setAt] = useState(0), [seen, setSeen] = useState(0), c = cases[at], solved = seen >= c.clues.length + 1;
  return (
    <div className="case">
      <div className="case-pick" role="group" aria-label="Faults">{cases.map((x, i) => <button key={x.id} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setSeen(0); }}>{x.report}</button>)}</div>
      <div className="case-desk">
        <p className="case-report"><Qube size={60} mood={solved ? "happy" : "busy"} /><span>{c.report}</span></p>
        <ol>{c.clues.slice(0, seen).map((k) => <li key={k.ask}><b>{k.ask}</b><code>{k.run}</code><samp>{k.see}</samp><p>{k.so}</p></li>)}</ol>
        <div role="status">{solved && <div className="case-end"><p><b>The cause.</b> {c.cause}</p><p><b>The fix.</b> {c.fix}</p></div>}</div>
        <div className="case-go">
          {seen < c.clues.length && <button type="button" className="button" onClick={() => setSeen(seen + 1)}>{seen ? "Look deeper" : "Where would you look first?"}</button>}
          {seen === c.clues.length && <button type="button" className="button" onClick={() => setSeen(seen + 1)}>I have a guess. Show the cause</button>}
          {solved && <><button type="button" className="button" onClick={() => openRead(c.read, [c.read])}>Read the idea behind it</button>{at < cases.length - 1 && <button type="button" className="button quiet" onClick={() => { setAt(at + 1); setSeen(0); }}>Next fault</button>}</>}
        </div>
      </div>
    </div>
  );
}

const human = (s: number) => { const [n, w] = s < 90 ? [s, "second"] : s < 5400 ? [s / 60, "minute"] : s < 129600 ? [s / 3600, "hour"] : s < 2.6e6 ? [s / 86400, "day"] : s < 4e7 ? [s / 2.63e6, "month"] : [s / 3.15e7, "year"]; const r = Math.round(n); return `${r.toLocaleString("en-US")} ${w}${r === 1 ? "" : "s"}`; };
const real = (ns: number) => (ns < 1000 ? `${ns} nanoseconds` : ns < 1e6 ? `${ns / 1000} microseconds` : `${ns / 1e6} ${ns === 1e6 ? "millisecond" : "milliseconds"}`);
/** Real waiting times, stretched until a person can feel them. */
export function FarAway({ far }: { far: typeof Far }) {
  const [on, setOn] = useState(0), top = Math.log10(far[far.length - 1].ns) - 1.6;
  return (
    <div className="far">
      <p className="lead">If your server&apos;s memory took one second, everything else would take this long.</p>
      <ol>{far.map((f, i) => <li key={f.name} data-on={i === on}><button type="button" aria-pressed={i === on} onClick={() => setOn(i)}><span>{f.name}</span><i style={{ "--w": `${((Math.log10(f.ns) - 1.6) / top) * 100}%`, "--i": i } as CSSProperties} /><strong>{human(f.ns / far[0].ns)}</strong><small>{f.say}. Really {real(f.ns)}</small></button></li>)}</ol>
      <p className="fine">The bars are squeezed. Each equal step to the right is ten times longer. Rounded numbers from <Out url="https://github.com/sirupsen/napkin-math">Napkin math</Out>, measured on cloud machines in late 2026.</p>
    </div>
  );
}

/** Many tools, one shelf at a time. */
export function Shelves({ shelves }: { shelves: typeof ShelvesData }) {
  const [at, setAt] = useState(0), s = shelves[at];
  return (
    <div className="shelves">
      <ol className="chain" aria-label="How the tools follow each other">{shelves.map((x, i) => <li key={x.id} data-on={i <= at}><button type="button" aria-pressed={i === at} onClick={() => setAt(i)}><i aria-hidden="true">{i + 1}</i><strong>{x.name}</strong><span>{x.first}</span></button></li>)}</ol>
      <p className="lead">{s.line} Start with <b>{s.first}</b>.</p>
      <ul key={s.id}>{s.tools.map(([name, when, url], i) => <li key={name} data-first={name === s.first} style={{ "--i": i } as CSSProperties}><Out url={url}>{name}</Out><span>{when}</span></li>)}</ul>
    </div>
  );
}

export function Videos({ videos }: { videos: typeof VideosData }) {
  const [at, setAt] = useState(0), g = videos[at];
  return (
    <div className="videos">
      <div role="group" aria-label="Kinds of video">{videos.map((x, i) => <button key={x.id} type="button" className="pill" aria-pressed={i === at} onClick={() => setAt(i)}>{x.name}</button>)}</div>
      <p className="lead">{g.line}{dot(g.line)}</p>
      <ul key={g.id}>{g.list.map((v, i) => <li key={v.url} style={{ "--i": i } as CSSProperties}><span className="play" aria-hidden="true">{/youtu|bilibili/.test(v.url) ? <svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" /></svg> : <svg viewBox="0 0 24 24" className="book"><path d="M12 7c-2-1.600-5-2-8-2v13c3 0 6 .4 8 2 2-1.600 5-2 8-2V5c-3 0-6 .4-8 2zM12 7v13" /></svg>}</span><h3><Out url={v.url}>{v.title}</Out></h3><p>{v.why}</p><p className="video-by">{v.by}{v.long && `, ${v.long}`}</p></li>)}</ul>
    </div>
  );
}
export { Icon };

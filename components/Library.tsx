"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useCopy } from "@/components/CopyBox";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { countEvent } from "@/lib/count";
import { useFind } from "@/lib/use-find";

export type Item = { id: string; kind: "learn" | "work"; group: string; name: string; line: string; icon: string; command: string; href: string; zip?: string; by?: string; scripts?: number; licence?: string; note?: string };
const STEP = 12;
const flat = (s: string) => s.toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim();

export type App = "claude" | "code" | "chat";
const apps: [id: App, name: string, line: string][] = [["claude", "Claude app", "On the web, a phone or a computer"], ["code", "Claude Code, Codex or Cursor", "An app that works in your project folder"], ["chat", "ChatGPT, Gemini or another chat", "Paste it as your first message"]];
const KEY = "freeskills-app";

/** The button that gives somebody a skill, the right one for the app they use. */
function Get({ x, app, done }: { x: Item; app: App; done?: () => void }) {
  const { copy, word } = useCopy(), sr = <span className="sr-only"> {x.name}</span>;
  if (app === "claude" && x.zip) return <a className="lib-go" href={x.zip} download onClick={() => { countEvent(`zip/${x.id}`); done?.(); }}>Download{sr}</a>;
  if (app === "code") return <button type="button" className="lib-go" aria-live="polite" onClick={() => { void copy(x.command); countEvent(`install/${x.id}`); done?.(); }}>{word === "Copy" ? "Copy install line" : word}<span className="sr-only"> for {x.name}</span></button>;
  return <Link className="lib-go" href={x.href}>{app === "chat" && x.kind === "learn" ? "Open it, then copy" : "See how to get it"}{sr}</Link>;
}

/** Every skill for an AI app in one place: ours that teach, and other people's that do a job. The app is asked for only when somebody wants a skill. */
export function Library({ items, how, plain }: { items: Item[]; /** A short list without a search, for one kind of person. */ plain?: boolean; /** What to do in each app. */ how: Record<App, ReactNode> }) {
  const [app, setApp] = useState<App | null>(null), [want, setWant] = useState<Item | null>(null), box = useRef<HTMLDialogElement>(null);
  useEffect(() => { const t = setTimeout(() => { try { const a = localStorage.getItem(KEY); if (apps.some(([id]) => id === a)) setApp(a as App); } catch { /* no storage */ } }, 0); return () => clearTimeout(t); }, []);
  const choose = (a: App) => { setApp(a); countEvent(`app/${a}`); try { localStorage.setItem(KEY, a); } catch { /* no storage */ } };
  const ask = (x: Item | null) => { setWant(x); box.current?.showModal(); };
  const { find, setFind } = useFind(), term = plain ? "" : find;
  const [kind, setKind] = useState<Item["kind"]>("learn"), [group, setGroup] = useState(""), [most, setMost] = useState(STEP), setTerm = setFind;
  const q = flat(term), hit = q ? items.filter((x) => q.split(" ").every((w) => flat(`${x.name} ${x.line} ${x.group} ${x.id}`).includes(w))) : items.filter((x) => x.kind === kind && (!group || x.group === group));
  const groups = [...new Set(items.filter((x) => x.kind === kind).map((x) => x.group))], shown = plain ? items : hit.slice(0, most);
  const count = (k: Item["kind"]) => items.filter((x) => x.kind === k).length;
  const turn = (k: Item["kind"]) => { setKind(k); setGroup(""); setMost(STEP); };
  return (
    <div className="lib">
      {!plain && <input type="search" value={term} onChange={(e) => { setTerm(e.target.value); setMost(STEP); }} placeholder={`Search ${items.length} skills`} aria-label="Search the skill library" />}
      {!plain && !q && <>
        <div className="lib-kinds" role="group" aria-label="What the skill does">
          <button type="button" aria-pressed={kind === "learn"} onClick={() => turn("learn")}><strong>Teach me</strong><span>{count("learn")} skills</span></button>
          <button type="button" aria-pressed={kind === "work"} onClick={() => turn("work")}><strong>Work with me</strong><span>{count("work")} skills</span></button>
        </div>
        <div className="lib-groups" role="group" aria-label="Group">{["", ...groups].map((g) => <button key={g} type="button" className="pill" aria-pressed={g === group} onClick={() => { setGroup(g); setMost(STEP); }}>{g || "All"}</button>)}</div>
      </>}
      <p className="sr-only" role="status">{hit.length} skills</p>
      {plain || hit.length ? <ul className="lib-list">{shown.map((x) => (
        <li key={x.kind + x.id}>
          <Link className="lib-top" href={x.href}><Picture slug={x.icon} /><span><strong>{x.name}</strong><span>{x.line}</span></span></Link>
          <div className="lib-do">
            {app ? <Get x={x} app={app} /> : <button type="button" className="lib-go" aria-haspopup="dialog" onClick={() => ask(x)}>Get this skill<span className="sr-only">: {x.name}</span></button>}
            <details className="lib-more"><summary>Details<span className="sr-only"> {x.name}</span></summary><div><p>By {x.by ?? "FreeSkills"}{x.licence && `, ${x.licence}`}. {x.scripts ? `Checked by us. It has ${x.scripts} ${x.scripts === 1 ? "script" : "scripts"}.` : "Checked by us. Plain text, without any program."}</p>{x.note && <p>{x.note}</p>}<p>Install line</p><code tabIndex={0}>{x.command}</code></div></details>
          </div>
        </li>))}</ul> : <p className="lib-none">No skill has that name. Try one simple word, such as data or design.</p>}
      {!plain && hit.length > most && <button type="button" className="button quiet more-jobs" onClick={() => setMost(most + STEP)}>Show {Math.min(STEP, hit.length - most)} more</button>}
      {app && <p className="lib-mine">Buttons are for {apps.find(([id]) => id === app)![1]}. <button type="button" className="fx-act" aria-haspopup="dialog" onClick={() => ask(null)}>Change the app, or see how to add a skill</button></p>}
      <dialog ref={box} className="lib-ask" aria-labelledby="lib-ask" onClick={(e) => { if (e.target === box.current) box.current.close(); }}>
        <div>
          <button type="button" className="lib-x" aria-label="Close" onClick={() => box.current?.close()}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
          <fieldset className="lib-app"><legend id="lib-ask">Which app do you use?</legend>{apps.map(([id, name, line]) => <label key={id} data-on={app === id}><input type="radio" name="app" checked={app === id} onChange={() => choose(id)} /><span><strong>{name}</strong><span>{line}</span></span></label>)}</fieldset>
          {app && <>{want && <p className="lib-do"><Get x={want} app={app} /></p>}<div className="lib-how">{how[app]}</div></>}
        </div>
      </dialog>
    </div>
  );
}

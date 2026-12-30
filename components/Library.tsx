"use client";
import { useEffect, useState, type ReactNode } from "react";
import { useCopy } from "@/components/CopyBox";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { countEvent } from "@/lib/count";

export type Item = { id: string; kind: "learn" | "work"; group: string; name: string; line: string; icon: string; command: string; href: string; zip?: string; by?: string };
const STEP = 12;
const flat = (s: string) => s.toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim();

export type App = "claude" | "code" | "chat";
const apps: [id: App, name: string, line: string][] = [["claude", "Claude app", "On the web, a phone or a computer"], ["code", "Claude Code, Codex or Cursor", "An app that works in your project folder"], ["chat", "ChatGPT, Gemini or another chat", "Paste it as your first message"]];
const KEY = "freeskills-app";

/** One skill with one button, the right one for the app somebody uses. */
function Row({ x, app }: { x: Item; app: App }) {
  const { copy, word } = useCopy(), sr = <span className="sr-only"> {x.name}</span>;
  const copied = () => { void copy(x.command); countEvent(`install/${x.id}`); };
  return (
    <li>
      <Link className="lib-top" href={x.href}><Picture slug={x.icon} /><span><strong>{x.name}</strong><span>{x.line}</span></span></Link>
      <div className="lib-do">
        {app === "claude" && x.zip ? <a className="lib-go" href={x.zip} download onClick={() => countEvent(`zip/${x.id}`)}>Download{sr}</a>
          : app === "code" ? <button type="button" className="lib-go" aria-live="polite" onClick={copied}>{word === "Copy" ? "Copy install line" : word}<span className="sr-only"> for {x.name}</span></button>
          : <Link className="lib-go" href={x.href}>{app === "chat" && x.kind === "learn" ? "Open it, then copy" : "See how to get it"}{sr}</Link>}
        <details className="lib-more"><summary>Details{sr}</summary><div><p>By {x.by ?? "FreeSkills"}. {x.zip ? "Plain text, without any program." : "Its folder was looked at and scanned for safety before it came here."}</p><p>Install line</p><code tabIndex={0}>{x.command}</code></div></details>
      </div>
    </li>
  );
}

/** Every skill for an AI app in one place: ours that teach, and other people's that do a job. */
export function Library({ items, how }: { items: Item[]; /** What to do in each app. */ how: Record<App, ReactNode> }) {
  const [app, setApp] = useState<App>("claude");
  useEffect(() => { const t = setTimeout(() => { try { const a = localStorage.getItem(KEY); if (apps.some(([id]) => id === a)) setApp(a as App); } catch { /* no storage */ } }, 0); return () => clearTimeout(t); }, []);
  const choose = (a: App) => { setApp(a); countEvent(`app/${a}`); try { localStorage.setItem(KEY, a); } catch { /* no storage */ } };
  const [kind, setKind] = useState<Item["kind"]>("learn"), [term, setTerm] = useState(""), [group, setGroup] = useState(""), [most, setMost] = useState(STEP);
  const q = flat(term), hit = q ? items.filter((x) => q.split(" ").every((w) => flat(`${x.name} ${x.line} ${x.group} ${x.id}`).includes(w))) : items.filter((x) => x.kind === kind && (!group || x.group === group));
  const groups = [...new Set(items.filter((x) => x.kind === kind).map((x) => x.group))], shown = hit.slice(0, most);
  const count = (k: Item["kind"]) => items.filter((x) => x.kind === k).length;
  const turn = (k: Item["kind"]) => { setKind(k); setGroup(""); setMost(STEP); };
  return (
    <div className="lib">
      <fieldset className="lib-app" id="use"><legend>Which app do you use?</legend>{apps.map(([id, name, line]) => <label key={id} data-on={app === id}><input type="radio" name="app" checked={app === id} onChange={() => choose(id)} /><span><strong>{name}</strong><span>{line}</span></span></label>)}</fieldset>
      <details className="lib-how"><summary>How to add a skill there</summary>{how[app]}</details>
      <input type="search" value={term} onChange={(e) => { setTerm(e.target.value); setMost(STEP); }} placeholder={`Search ${items.length} skills`} aria-label="Search the skill library" />
      {!q && <>
        <div className="lib-kinds" role="group" aria-label="What the skill does">
          <button type="button" aria-pressed={kind === "learn"} onClick={() => turn("learn")}><strong>Teach me</strong><span>{count("learn")} skills</span></button>
          <button type="button" aria-pressed={kind === "work"} onClick={() => turn("work")}><strong>Work with me</strong><span>{count("work")} skills</span></button>
        </div>
        <div className="lib-groups" role="group" aria-label="Group">{["", ...groups].map((g) => <button key={g} type="button" className="pill" aria-pressed={g === group} onClick={() => { setGroup(g); setMost(STEP); }}>{g || "All"}</button>)}</div>
      </>}
      <p className="sr-only" role="status">{hit.length} skills</p>
      {hit.length ? <ul className="lib-list">{shown.map((x) => <Row key={x.kind + x.id} x={x} app={app} />)}</ul> : <p className="lib-none">No skill has that name. Try one simple word, such as data or design.</p>}
      {hit.length > most && <button type="button" className="button quiet more-jobs" onClick={() => setMost(most + STEP)}>Show {Math.min(STEP, hit.length - most)} more</button>}
    </div>
  );
}

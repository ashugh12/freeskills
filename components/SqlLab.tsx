"use client";
import "@/app/styles/skill.css";
import { useCallback, useEffect, useRef, useState } from "react";
import { Mini } from "@/components/Mini";
import { openRead } from "@/components/Reader";
import { judge, type Db as Database, type Table, type Verdict } from "@/lib/sql-judge";
import { seed, tables, tasks, type Task } from "@/content/backend/practice";
import { countEvent } from "@/lib/count";
import { toggleDone, useDone } from "@/lib/progress";
import { site } from "@/lib/site";

/** A real SQLite in a worker of its own, so a query that never ends cannot freeze the page. */
class Db implements Database {
  private worker?: Worker; private n = 0;
  private get w() { return (this.worker ??= new Worker(`${site.basePath}/sql/worker.js`)); }
  private ask(message: Record<string, unknown>, wait: number) {
    const id = ++this.n, w = this.w;
    return new Promise<Table[]>((ok, no) => {
      const end = () => { clearTimeout(timer); w.removeEventListener("message", hear); w.removeEventListener("error", broke); };
      const hear = (e: MessageEvent) => { if (e.data.id !== id) return; end(); if (e.data.error) no(new Error(e.data.error)); else ok(e.data.results ?? []); };
      const broke = () => { end(); this.stop(); no(new Error("The practice database could not load. Check your connection and try again.")); };
      const timer = setTimeout(() => { end(); this.stop(); no(new Error("That took too long, so it was stopped. Does the query ever end?")); }, wait);
      w.addEventListener("message", hear); w.addEventListener("error", broke); w.postMessage({ id, ...message });
    });
  }
  async fresh() { await this.ask({ action: "open" }, 30_000); await this.run(seed); }
  run(sql: string) { return this.ask({ action: "exec", sql }, 4_000); }
  stop() { this.worker?.terminate(); this.worker = undefined; }
}

export function SqlLab() {
  const done = useDone(), is = (t: Task) => done.includes(`sql/${t.id}`);
  const [at, setAt] = useState(0), t = tasks[at], [text, setText] = useState(t.start), [help, setHelp] = useState(0), [busy, setBusy] = useState(false);
  const [shown, setShown] = useState<Table | null>(null), [verdict, setVerdict] = useState<Verdict | null>(null);
  const db = useRef<Db>(undefined), turn = useRef(0);
  useEffect(() => () => db.current?.stop(), []);
  const go = useCallback((i: number) => { turn.current++; setAt(i); setText(tasks[i].start); setHelp(0); setShown(null); setVerdict(null); setBusy(false); }, []);
  const run = async () => {
    if (busy || !text.trim()) return;
    const mine = ++turn.current; setBusy(true); setVerdict(null);
    db.current ??= new Db();
    const r = await judge(db.current, t, text).catch((e: Error) => ({ shown: null, verdict: { good: false, text: e.message } }));
    if (mine !== turn.current) return;
    setShown(r.shown); setVerdict(r.verdict); setBusy(false);
    if (r.verdict.good && !is(t)) { toggleDone(`sql/${t.id}`); countEvent(`sql/${t.id}`); }
  };
  const solved = tasks.filter(is).length;
  return (
    <div className="sql">
      <p className="lead">A real database, inside this page. You cannot break anything.</p>
      <div className="sql-pick" role="group" aria-label="Tasks">{tasks.map((x, i) => <button key={x.id} type="button" aria-pressed={i === at} data-done={is(x)} aria-label={`${i + 1}. ${x.title}${is(x) ? ", solved" : ""}`} title={x.title} onClick={() => go(i)}>{i + 1}</button>)}<span>{solved} of {tasks.length} solved</span></div>
      <div className="sql-desk">
        <div className="sql-task">
          <h3>{t.title}</h3><p>{t.ask}</p>
          <ul aria-label="Tables">{tables.map(([n, cols]) => <li key={n}><b>{n}</b>{cols.map((c) => <code key={c}>{c}</code>)}</li>)}</ul>
          <p className="sql-help"><Mini icon="eye" aria-expanded={help > 0} onClick={() => setHelp(help ? 0 : 1)}>{help ? "Hide the hint" : "Give me a hint"}</Mini></p>
          {help > 0 && <p className="sql-hint">{t.hint} {help === 1 && <button type="button" onClick={() => setHelp(2)}>Show the answer</button>}</p>}
          {help > 1 && <pre tabIndex={0}>{t.answer}</pre>}
        </div>
        <div className="sql-work">
          <label><span>Your SQL</span><textarea value={text} rows={5} spellCheck={false} autoCapitalize="off" autoCorrect="off" onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); } }} /></label>
          <p className="sql-go"><button type="button" className="button" onClick={run} disabled={busy}>{busy ? "Asking" : "Run it"}</button>{text !== t.start && <button type="button" className="button quiet" onClick={() => { setText(t.start); setShown(null); setVerdict(null); }}>Start again</button>}</p>
          <div role="status">{verdict && <div className="sql-say" data-good={verdict.good}><p><b>{verdict.good ? "Right." : "Not yet."}</b> {verdict.text}</p>{verdict.good && <p>{at < tasks.length - 1 && <button type="button" className="button" onClick={() => go(at + 1)}>Next: {tasks[at + 1].title}</button>}{t.read && <button type="button" className="button quiet" onClick={() => openRead(t.read!, [t.read!])}>Read the idea behind it</button>}</p>}</div>}</div>
          {shown && <div className="sql-rows" tabIndex={0} role="region" aria-label="Rows"><table><thead><tr>{shown.columns.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr></thead><tbody>{shown.values.slice(0, 30).map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j}>{v === null ? <i>NULL</i> : String(v)}</td>)}</tr>)}</tbody></table></div>}
        </div>
      </div>
      <p className="fine">Each run starts with a fresh copy. This is SQLite. PostgreSQL uses the same commands here, but its plan looks different and says Seq Scan or Index Scan.</p>
    </div>
  );
}

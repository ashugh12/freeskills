"use client";
import "@/app/styles/magic.css";
import { type CSSProperties, Fragment, useEffect, useMemo, useRef, useState } from "react";
import { Away } from "@/components/Away";
import Link from "@/components/Go";
import { Phone } from "@/components/Phone";
import type { Dialler } from "@/lib/dial-number";
import { countEvent } from "@/lib/count";
import { Busy, live, plainWord, type Live } from "@/lib/github-live";
import { best, total, type Entry } from "@/lib/repo-score";

type Topic = { id: string; name: string; also: string[]; group: string };
type Sort = "best" | "relevance" | "depth" | "structure";
type Show = { word: string; topic?: string; list: Live[]; state: "ready" | "calling" | "busy" | "none" | "failed" };
const flat = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}+#]+/gu, " ").trim();
const sorts: [Sort, string][] = [["best", "Best match"], ["relevance", "Relevance"], ["depth", "Depth"], ["structure", "Structure"]];
const said = (s: string) => s.replace(/:[a-z0-9_+-]+:/g, "").replace(/\s+/g, " ").trim();
const Meter = ({ name, n }: { name: string; n: number }) => <div className="meter"><dt>{name}</dt><dd>{n.toFixed(1)}<i aria-hidden="true" style={{ "--n": n / 10 } as CSSProperties} /></dd></div>;

export function Magic({ topics, quick, start, guides, book }: { topics: Topic[]; quick: string[]; start: string; guides: Record<string, string>; book: Record<string, Entry[]> }) {
  const [text, setText] = useState(""), [sort, setSort] = useState<Sort>("best"), phone = useRef<Dialler>(null), call = useRef<AbortController>(undefined), out = useRef<HTMLElement>(null);
  const [pages, setPages] = useState(book), byId = useMemo(() => new Map(topics.map((t) => [t.id, t])), [topics]);
  const [show, setShow] = useState<Show>({ word: byId.get(start)!.name, topic: start, list: book[start], state: "ready" });
  const names = useMemo(() => topics.map((t) => ({ t, all: [t.name, ...t.also].map(flat) })), [topics]);
  const typed = flat(text), hints = typed ? names.filter((x) => x.all.some((a) => a.startsWith(typed) || a.includes(` ${typed}`))).slice(0, 5).map((x) => x.t) : [];
  // While files are still being read, the order stays as it is, so that nothing jumps away under a finger.
  const list = show.list.some((e) => e.state === "reading") ? show.list : [...show.list].sort((a, b) => +!!a.state - +!!b.state || (sort === "best" ? best(a, b) : sort === "relevance" ? +!!b.ours - +!!a.ours || b.relevance - a.relevance : b[sort] - a[sort] || total(b) - total(a)));
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  /** A new question ends the old one. */
  const begin = () => { call.current?.abort(); return (call.current = new AbortController()); };

  async function open(topic: Topic, press?: number) {
    const mine = begin(); setText(""); setSort("best"); countEvent(`dial/${topic.id}`);
    // The telephone rings along. The list never waits for it.
    void phone.current?.dial(press ?? topic.name);
    const put = (l: Entry[]) => { setShow({ word: topic.name, topic: topic.id, list: l, state: "ready" }); history.replaceState(null, "", `${base}/github/${topic.id}/`); reveal(); };
    if (pages[topic.id]) return put(pages[topic.id]);
    setShow({ word: topic.name, topic: topic.id, list: [], state: "calling" });
    try { const r = await fetch(`${base}/dial/${topic.id}.json`, { signal: mine.signal }); if (!r.ok) throw new Error(); const l = (await r.json()) as Entry[]; setPages((p) => ({ ...p, [topic.id]: l })); if (!mine.signal.aborted) put(l); }
    catch { if (!mine.signal.aborted) setShow({ word: topic.name, topic: topic.id, list: [], state: "failed" }); }
  }
  /** Only moves the page if the list is out of sight. */
  const reveal = () => { out.current?.scrollTo({ top: 0 }); const box = out.current?.getBoundingClientRect(); if (box && (box.top > innerHeight * 0.7 || box.top < -40)) out.current!.scrollIntoView({ block: "start" }); };
  async function look(given = text) {
    const word = given.trim(), q = flat(word); if (!q) return;
    const known = names.find((x) => x.all.includes(q)) ?? names.find((x) => q.length > 2 && x.all.some((a) => a.startsWith(q)));
    if (known) return open(known.t);
    const mine = begin(); setSort("best"); setShow({ word, list: [], state: "calling" }); countEvent("dial/live"); void phone.current?.dial(word);
    history.replaceState(null, "", `${base}/github/?q=${encodeURIComponent(plainWord(word))}`);
    let some = false;
    const put = (l: Live[]) => { if (mine.signal.aborted) return; if (!some) { some = true; setTimeout(reveal, 0); } setShow({ word, list: l, state: "ready" }); };
    try { const all = await live(word, mine.signal, put); if (!mine.signal.aborted) { if (all.length) put(all); else setShow({ word, list: [], state: "none" }); } }
    catch (e) { if (!mine.signal.aborted && !some) setShow({ word, list: [], state: e instanceof Busy ? "busy" : "failed" }); }
  }
  // A link with a word in it asks for the word.
  const asked = useRef(look);
  useEffect(() => { asked.current = look; });
  useEffect(() => { const w = new URLSearchParams(location.search).get("q")?.slice(0, 60), t = setTimeout(() => { if (w) void asked.current(w); }, 0); return () => { clearTimeout(t); call.current?.abort(); }; }, []);
  const hole = (n: number) => { const rest = topics.filter((t) => t.id !== show.topic); void open(n ? byId.get(quick[n - 1])! : rest[Math.floor(Math.random() * rest.length)], n); };
  return (
    <div className="magic">
      <div className="magic-desk" id="telephone">
        <Phone word={show.word} onHole={hole} ref={phone} />
        <ol className="magic-quick" aria-label="Quick numbers">{quick.map((id, i) => <li key={id}><button type="button" aria-pressed={show.topic === id} onClick={() => hole(i + 1)}><b>{i + 1}</b>{byId.get(id)!.name}</button></li>)}<li><button type="button" onClick={() => hole(0)}><b>0</b>Surprise me</button></li></ol>
      </div>
      <div className="magic-side">
        <form onSubmit={(e) => { e.preventDefault(); void look(); }} role="search">
          <label htmlFor="magic-word">What do you want to learn?</label>
          <div><input id="magic-word" type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="eval, react, robotics" autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={60} enterKeyHint="search" /><button className="button" disabled={!typed}>Search</button></div>
          <p className="magic-else"><button type="button" className="pill" onClick={() => hole(0)}>Surprise me</button><a className="pill" href="#telephone">Use the telephone</a></p>
          {hints.length > 0 && <p className="magic-hints">{hints.map((t) => <button key={t.id} type="button" className="pill" onClick={() => void open(t)}>{t.name}</button>)}</p>}
        </form>
        <section className="magic-page" ref={out} aria-labelledby="magic-title" aria-busy={show.state === "calling"} tabIndex={0}>
          <header><i className="magic-read" aria-hidden="true" /><h2 id="magic-title">{show.word}</h2><p role="status">{show.state === "calling" ? "Looking" : show.state === "ready" ? `${list.length} ${list.length === 1 ? "repository" : "repositories"}${show.topic ? "" : list.some((e) => e.state === "reading") ? ", reading their files" : ", from GitHub"}` : ""}</p></header>
          {show.state === "ready" && <>
            <div className="magic-sort" role="group" aria-label="Sort by">{sorts.map(([id, name]) => <button key={id} type="button" className="pill" aria-pressed={sort === id} onClick={() => { setSort(id); out.current?.scrollTo({ top: 0 }); }}>{name}</button>)}</div>
            <ol className="magic-list" key={show.word}>{list.map((e, i) => { const [who, name] = e.repo.split("/"), url = `https://github.com/${e.repo}`; return (<Fragment key={e.repo}>
              <li style={{ "--i": i } as CSSProperties}>
                <h3><a href={url} target="_blank" rel="noopener noreferrer"><span>{who}/</span>{name}<Away url={url} /></a></h3>
                <p>{said(e.about)}</p>
                <dl>{e.ours ? <div className="meter meter-ours"><dt>Relevance</dt><dd>our pick</dd></div> : <Meter name="Relevance" n={e.relevance} />}{e.state ? <div className="meter meter-wait"><dt>Depth and structure</dt><dd>{e.state === "reading" ? "reading" : "not read"}</dd></div> : <><Meter name="Depth" n={e.depth} /><Meter name="Structure" n={e.structure} /></>}</dl>
                <p className="magic-foot">{guides[e.repo] ? <Link href={`/repos/${guides[e.repo]}/`}>Read our guide first</Link> : e.start && <a href={`${url}/${e.startIs === "folder" ? "tree" : "blob"}/HEAD/${encodeURIComponent(e.start)}`} target="_blank" rel="noopener noreferrer">Begin in {e.start}<span className="sr-only"> of {name} (opens in a new tab)</span></a>}<span className="magic-star"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z" /></svg>{Intl.NumberFormat("en", { notation: "compact" }).format(e.stars)}<span className="sr-only"> stars</span></span>{(e.guides ?? 0) > 1 && <span>In {e.guides} guides</span>}<span>{e.licence === "Own licence" ? "Read its licence" : e.licence ?? "No licence: read, do not copy"}</span></p>
              </li></Fragment>); })}</ol>
            {list.some((e) => e.state === "unread") && <p className="magic-part">GitHub stopped answering, so some projects have no scores for depth and structure. It allows only a few new searches each hour without an account.</p>}
            {/* A sponsor could stand here one day, after the ten organic results. It is not built, and nothing is reserved for it.
                If a later release adds one, it must: be labelled as a sponsor; keep the order of the results; reserve only its own height
                for this screen width in the first render; and leave no gap or jump when an ad blocker or an empty answer removes it. */}
          </>}
          {show.state === "calling" && <div className="magic-wait" aria-hidden="true"><i /><i /><i /></div>}
          {show.state === "none" && <p className="magic-empty">Nobody answered. Try one common English word, or pick a number on the telephone.</p>}
          {show.state === "busy" && <p className="magic-empty">The line is busy. GitHub allows a few new searches each hour without an account. The words in our phone book always work.</p>}
          {show.state === "failed" && <p className="magic-empty">The call did not go through. Check your connection and try again.</p>}
        </section>
      </div>
    </div>
  );
}

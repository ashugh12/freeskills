"use client";
import { useSay } from "@/lib/say";
import Link from "@/components/Go";
import { useContext, useMemo, useRef, useState, type PointerEvent, type RefObject } from "react";
import { didToday, markToday, setAgain, useAgain } from "@/lib/again";

export { markToday };
import { Flow } from "@/components/flow";
import { Burst } from "@/components/Burst";
import { countEvent } from "@/lib/count";
import { homeOf } from "@/lib/home-of";
import type { Word } from "@/lib/words";
import { toggleDone, useDone } from "@/lib/progress";

const kinds = [["need", "Need to know"], ["tech", "Technical"], ["build", "For building"], ["ask", "Asked in interviews"], ["all", "All"]] as const;
type Kind = (typeof kinds)[number][0];
const fits = (x: Word, k: Kind) => k === "all" || (k === "ask" ? x.ask : x.level === ["need", "tech", "build"].indexOf(k));
export const wordId = (slug: string, w: string) => `word/${slug}/${w.toLowerCase()}`;

const SET = 5;
/** One word on a card. To the right: I know it. To the left: not yet. The buttons and the arrow keys do the same. */
function Swipe({ word, on, behind, head }: { word: Word; on: (got: boolean) => void; behind: number; head: RefObject<HTMLHeadingElement | null> }) {
  const say = useSay(), card = useRef<HTMLDivElement>(null), from = useRef<{ x: number; y: number; id: number } | null>(null), [open, setOpen] = useState(false), [out, setOut] = useState<"" | "left" | "right">("");
  const pull = (x: number) => card.current?.style.setProperty("--pull", `${x}`);
  const leave = (got: boolean) => { if (out) return; setOut(got ? "right" : "left"); setTimeout(() => on(got), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 210); };
  const end = (e: PointerEvent<HTMLDivElement>, stop?: boolean) => {
    const f = from.current; if (!f || f.id !== e.pointerId) return; from.current = null; card.current!.dataset.drag = "";
    const x = e.clientX - f.x; if (!stop && Math.abs(x) > 74) return leave(x > 0);
    pull(0); if (!stop && Math.hypot(x, e.clientY - f.y) < 7) setOpen((o) => !o);
  };
  return (
    <>
      <div className="swipe-pile" data-behind={Math.min(behind, 2)}>
        <div className="swipe" ref={card} data-out={out || undefined}
          onPointerDown={(e) => { if (e.button || out) return; from.current = { x: e.clientX, y: e.clientY, id: e.pointerId }; e.currentTarget.setPointerCapture(e.pointerId); e.currentTarget.dataset.drag = "1"; }}
          onPointerMove={(e) => { if (from.current?.id === e.pointerId) pull(Math.round(e.clientX - from.current.x)); }} onPointerUp={end} onPointerCancel={(e) => end(e, true)}>
          <h3 ref={head} tabIndex={-1} onKeyDown={(e) => { if (e.key === "ArrowRight") leave(true); else if (e.key === "ArrowLeft") leave(false); else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(!open); } }}>{word.w}</h3>
          {open ? <p className="words-mean">{word.m}</p> : <p className="swipe-hint">{say("Tap to see what it means")}</p>}
        </div>
      </div>
      {!open && <button type="button" className="sr-only" onClick={() => setOpen(true)}>{say("Tap to see what it means")}</button>}
      <div className="words-act swipe-act"><button type="button" className="button quiet" onClick={() => leave(false)}>{say("Not yet")}</button><button type="button" className="button" onClick={() => leave(true)}>{say("I know it")}</button></div>
    </>
  );
}

/** Five words, then a clear end. Most people who met the whole list at once left without finishing anything. */
function Five({ slug, words, onTest, recap, onEnd }: { slug: string; words: Word[]; onTest?: () => void; recap?: boolean; onEnd?: () => void }) {
  const flow = useContext(Flow), say = useSay(), done = useDone(), again = useAgain(), id = (x: Word) => wordId(slug, x.w), known = (x: Word) => done.includes(id(x)), hard = (x: Word) => again.includes(id(x));
  const [held, setHeld] = useState<Word[] | null>(null), [at, setAt] = useState(0), [seen, setSeen] = useState<string[]>([]), head = useRef<HTMLHeadingElement>(null);
  // Words that were hard come first, then the ones everybody needs. A warm-up also asks for old ones again, other ones each day.
  const fresh = (skip: string[]) => {
    if (recap) { const old = words.filter((x) => known(x) && !hard(x)), turn = old.length ? (new Date().getDate() * SET) % old.length : 0; return [...words.filter(hard), ...old.slice(turn), ...old.slice(0, turn)].slice(0, SET); }
    const open = words.filter((x) => !known(x)).sort((a, b) => +hard(b) - +hard(a) || a.level - b.level), unseen = open.filter((x) => !skip.includes(x.w)); return (unseen.length ? unseen : open).slice(0, SET);
  };
  const five = held ?? fresh(seen), now = five[at], end = five.length > 0 && at >= five.length;
  const focus = () => setTimeout(() => head.current?.focus({ preventScroll: true }), 0);
  const on = (got: boolean) => {
    if (got !== known(now)) toggleDone(id(now));
    setAgain(id(now), !got);
    if (!held) setHeld(five);
    if (!seen.length) countEvent(`words/${slug}/${recap ? "recap" : "first"}`);
    if (at + 1 === five.length) { countEvent(`words/${slug}/five`); countEvent("words/five"); markToday(slug); }
    setSeen([...seen, now.w]); setAt(at + 1); focus();
  };
  const more = () => { setHeld(fresh(seen)); setAt(0); focus(); };
  if (!five.length) return <aside className="words-card words-end"><h3>{say("You know all of them")}</h3><p>{say("Now go on and build something with them.")}</p>{flow && <div className="words-act"><button type="button" className="button" onClick={flow.go}>{say("Next: {name}", { name: flow.name })}</button></div>}</aside>;
  const not = five.filter((x) => !known(x)), got = five.filter(known);
  return (
    <aside className="words-card words-five" data-end={end || undefined}>
      <p className="words-dots"><span aria-hidden="true">{five.map((x, i) => <i key={x.w} data-on={i < at ? (known(x) ? "yes" : "no") : undefined} data-now={i === at || undefined} />)}</span><span>{end ? say("Done for today") : say("Word {n} of {all}", { n: at + 1, all: five.length })}</span></p>
      {end ? <>
        <Burst />
        <h3 ref={head} tabIndex={-1}>{say("{n} words. A good start.", { n: five.length })}</h3>
        {not.length > 0 && <dl className="words-not">{not.map((x) => <div key={x.w}><dt>{x.w}</dt><dd>{x.m}</dd></div>)}</dl>}
        {got.length > 0 && <ul className="words-got">{got.map((x) => <li key={x.w}>{x.w}</li>)}</ul>}
        {recap ? <div className="words-act"><button type="button" className="button" onClick={onEnd}>{say("Go on")}</button></div>
          : flow ? <><div className="words-act words-on"><button type="button" className="button" onClick={flow.go}>{say("Next: {name}", { name: flow.name })}</button><button type="button" className="button quiet" onClick={more}>{say("Five more")}</button></div><p className="words-see"><Link href={`${homeOf(slug)}words/`}>{say("See all {n} words", { n: words.length })}</Link></p></>
          : <><p>{say("You can stop here. This browser remembers your place.")}</p><div className="words-act"><button type="button" className="button" onClick={more}>{say("Five more")}</button><button type="button" className="button quiet" onClick={onTest}>{say("Test me")}</button></div></>}
      </> : <Swipe key={`${seen.length}${now.w}`} word={now} on={on} behind={five.length - at - 1} head={head} />}
    </aside>
  );
}

/** Is a warm-up due? Only for somebody who met words of this skill before, finished the step with the words, and has not done one today. */
export function warmDue(slug: string, after: string) {
  const get = (k: string): string[] => { try { const v = JSON.parse(localStorage.getItem(k) ?? "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };
  const done = get("freeskills-path-v1");
  return done.includes(after) && [...done, ...get("freeskills-again-v1")].filter((x) => String(x).startsWith(`word/${slug}/`)).length >= 3 && !didToday(slug);
}
export const Warm = ({ slug, words, onEnd }: { slug: string; words: Word[]; onEnd: () => void }) => <div className="words" data-one><Five slug={slug} words={words} recap onEnd={onEnd} /></div>;
/** The step of a course where the words are met: the cards and nothing else. */
export const WordCards = ({ slug, words }: { slug: string; words: Word[] }) => <div className="words" data-one><Five slug={slug} words={words} /></div>;

/** The keywords of one skill, from A to Z. Tap a word to see what it means, or test yourself. */
export function Words({ slug, words }: { slug: string; words: Word[] }) {
  const say = useSay();
  const done = useDone(), [kind, setKind] = useState<Kind>("need"), [find, setFind] = useState(""), [on, setOn] = useState(""), [test, setTest] = useState(false), [open, setOpen] = useState(false), [all, setAll] = useState(false);
  const known = (x: Word) => done.includes(wordId(slug, x.w)), q = find.trim().toLowerCase();
  const list = useMemo(() => words.filter((x) => (q ? `${x.w} ${x.m}`.toLowerCase().includes(q) : fits(x, kind))), [words, kind, q]);
  const letters = [...new Set(list.map((x) => x.w[0].toUpperCase()))], got = list.filter(known).length;
  const now = list.find((x) => x.w === on) ?? (test ? list.find((x) => !known(x)) : undefined) ?? list[0], at = now ? list.indexOf(now) : -1;
  const go = (i: number) => { setOn(list[(i + list.length) % list.length].w); setOpen(false); };
  // In a test, the next word is one they do not know yet.
  const after = () => { for (let i = 1; i <= list.length; i++) { const x = list[(at + i) % list.length]; if (x !== now && !known(x)) return go(list.indexOf(x)); } go(at + 1); };
  const pick = (k: Kind) => { setKind(k); setFind(""); setOn(""); setOpen(false); };
  return (
    <div className="words" data-one={!all || undefined}>
      {!all && <p className="words-enough">{say("Five a day is enough. You do not need all {n} to go on.", { n: words.length })}</p>}
      {all && <div className="words-top">
        <div role="group" aria-label={say("Kind of word")}>{kinds.map(([id, name]) => <button key={id} type="button" className="pill" aria-pressed={!q && kind === id} onClick={() => pick(id)}>{say(name)} <small>{words.filter((x) => fits(x, id)).length}</small></button>)}</div>
        <label><span className="sr-only">{say("Find a word")}</span><input type="search" value={find} placeholder={say("Find a word")} onChange={(e) => { setFind(e.target.value); setOn(""); setOpen(false); }} /></label>
      </div>}
      {!all && !test ? <Five slug={slug} words={words} onTest={() => setTest(true)} /> : now ? <div className="words-in">
        {all && <div className="words-list">{letters.map((l) => (
          <div key={l} role="group" aria-label={l}><b aria-hidden="true">{l}</b><p>{list.filter((x) => x.w[0].toUpperCase() === l).map((x) => <button key={x.w} type="button" aria-pressed={x === now} data-known={known(x)} onClick={() => { setOn(x.w); setOpen(false); }}>{x.w}</button>)}</p></div>
        ))}</div>}
        <aside className="words-card" aria-live="polite">
          <p className="words-group">{now.group}{now.ask && <span>{say("Asked in interviews")}</span>}</p>
          <h3>{now.w}</h3>
          {test && !open ? <button type="button" className="words-show" onClick={() => setOpen(true)}>{say("Say it in your own words. Then look.")}</button> : <p className="words-mean">{now.m}</p>}
          <div className="words-act">
            <button type="button" className="button" aria-pressed={known(now)} onClick={() => { toggleDone(wordId(slug, now.w)); setAgain(wordId(slug, now.w), known(now)); if (!known(now)) after(); }}>{known(now) ? say("Forgot it") : say("I know it")}</button>
            <button type="button" className="button quiet" onClick={() => (test ? after() : go(at + 1))}>{say("Next word")}</button>
          </div>
          <p className="words-count"><span aria-hidden="true"><i style={{ width: `${(got / list.length) * 100}%` }} /></span>{say("{n} of {all} known", { n: got, all: list.length })}</p>
          <button type="button" className="words-test" aria-pressed={test} onClick={() => { setTest(!test); setOpen(false); }}>{test ? say("Show meanings") : say("Test me")}</button>
        </aside>
      </div> : <p className="words-none">{say("No word matches. Try a shorter one.")} <button type="button" className="button quiet small" onClick={() => pick("all")}>{say("Show all words")}</button></p>}
      {!all && <button type="button" className="words-all" onClick={() => setAll(true)}>{say("Choose from all {n} words", { n: words.length })}</button>}
      {all && <p className="fine"><Link href={`${homeOf(slug)}words/`}>{say("All {n} words with meanings, on one page", { n: words.length })}</Link></p>}
    </div>
  );
}

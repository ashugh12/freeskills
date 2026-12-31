"use client";
import { useSay } from "@/lib/say";
import Link from "@/components/Go";
import { useMemo, useState } from "react";
import { homeOf } from "@/lib/home-of";
import type { Word } from "@/lib/words";
import { toggleDone, useDone } from "@/lib/progress";

const kinds = [["need", "Need to know"], ["tech", "Technical"], ["build", "For building"], ["ask", "Asked in interviews"], ["all", "All"]] as const;
type Kind = (typeof kinds)[number][0];
const fits = (x: Word, k: Kind) => k === "all" || (k === "ask" ? x.ask : x.level === ["need", "tech", "build"].indexOf(k));
export const wordId = (slug: string, w: string) => `word/${slug}/${w.toLowerCase()}`;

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
      {all && <div className="words-top">
        <div role="group" aria-label={say("Kind of word")}>{kinds.map(([id, name]) => <button key={id} type="button" className="pill" aria-pressed={!q && kind === id} onClick={() => pick(id)}>{say(name)} <small>{words.filter((x) => fits(x, id)).length}</small></button>)}</div>
        <label><span className="sr-only">{say("Find a word")}</span><input type="search" value={find} placeholder={say("Find a word")} onChange={(e) => { setFind(e.target.value); setOn(""); setOpen(false); }} /></label>
      </div>}
      {now ? <div className="words-in">
        {all && <div className="words-list">{letters.map((l) => (
          <div key={l} role="group" aria-label={l}><b aria-hidden="true">{l}</b><p>{list.filter((x) => x.w[0].toUpperCase() === l).map((x) => <button key={x.w} type="button" aria-pressed={x === now} data-known={known(x)} onClick={() => { setOn(x.w); setOpen(false); }}>{x.w}</button>)}</p></div>
        ))}</div>}
        <aside className="words-card" aria-live="polite">
          <p className="words-group">{now.group}{now.ask && <span>{say("Asked in interviews")}</span>}</p>
          <h3>{now.w}</h3>
          {test && !open ? <button type="button" className="words-show" onClick={() => setOpen(true)}>{say("Say it in your own words. Then look.")}</button> : <p className="words-mean">{now.m}</p>}
          <div className="words-act">
            <button type="button" className="button" aria-pressed={known(now)} onClick={() => { toggleDone(wordId(slug, now.w)); if (!known(now)) after(); }}>{known(now) ? say("Forgot it") : say("I know it")}</button>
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

"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Burst } from "@/components/Burst";
import { countEvent } from "@/lib/count";
import { toggleDone, useDone } from "@/lib/progress";
import { useSay } from "@/lib/say";
import { enter } from "@/lib/turn";
import type { Word } from "@/lib/words";
import { markToday, Warm, warmDue } from "@/components/Words";
import { Flow } from "@/components/flow";

export type Screen = { id: string; key: string; title: string; ask: string; /** Said in the list, if it is not the same as the heading. */ hint?: string; body: ReactNode; /** Heavy and playful things wait until the screen is opened. */ lazy?: ReactNode; /** Comes after the lazy part, and is always in the page for search engines. */ more?: ReactNode };
const Arrow = ({ back }: { back?: boolean }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={back ? "M14.500 5l-7 7 7 7" : "M9.500 5l7 7-7 7"} /></svg>;
const Tick = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11" /></svg>;

/** A course: first an overview, then one thing on each screen. While a screen is open, the menu, the footer and everything else are away.
 *  Each screen has its own address, such as #words, so Back, links and a reload work as on any page. */
export function Course({ slug, words, top, screens, children }: { slug: string; words: Word[]; top: ReactNode; screens: Screen[]; children?: ReactNode }) {
  const say = useSay(), done = useDone(), [at, setAt] = useState(-1), [seen, setSeen] = useState<string[]>([]), [warm, setWarm] = useState(false), [hop, setHop] = useState(false);
  const box = useRef<HTMLDivElement>(null), last = useRef(-1);
  const show = useCallback((i: number, quiet?: boolean) => {
    const before = last.current; last.current = i; setAt(i); setHop(false);
    if (i >= 0) setSeen((l) => (l.includes(screens[i].key) ? l : [...l, screens[i].key]));
    // Words first, then the content: once a day, when somebody comes back to go on.
    setWarm(i >= 0 && before < 0 && screens[i].key !== "words" && warmDue(slug, screens[0].id));
    scrollTo({ top: 0, behavior: "instant" });
    if (!quiet) setTimeout(() => box.current?.querySelector<HTMLElement>(i < 0 ? "h1" : ".focus:not([hidden]) [data-ask]")?.focus({ preventScroll: true }), 0);
  }, [screens, slug]);
  useEffect(() => {
    const find = () => screens.findIndex((s) => s.key === location.hash.slice(1));
    const t = setTimeout(() => { const i = find(); if (i >= 0) show(i, true); }, 0), move = () => { const i = find(); if (i !== last.current) show(i); };
    addEventListener("popstate", move); addEventListener("hashchange", move);
    return () => { clearTimeout(t); removeEventListener("popstate", move); removeEventListener("hashchange", move); };
  }, [screens, show]);
  useEffect(() => { const d = document.documentElement.dataset; if (at >= 0) d.focus = "on"; else delete d.focus; return () => { delete d.focus; }; }, [at]);

  const go = (i: number) => { enter(i < 0 ? "" : screens[i].key, at >= 0 ? screens[at].key : undefined); show(i); };
  const s = screens[at], next = screens[at + 1];
  const finish = () => {
    if (hop) return;
    if (!done.includes(s.id)) { toggleDone(s.id); countEvent(`done/${s.id.replace(/^(skill|step)\//, "")}`); }
    setHop(true); setTimeout(() => go(next ? at + 1 : -1), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420);
  };
  const forward = next ? say("Next: {name}", { name: next.title }) : say("Finish the path");
  return (
    <div className="course" ref={box}>
      <div hidden={at >= 0}>
        {top}
        <section className="course-list" aria-labelledby="course-steps"><h2 id="course-steps">{say("{n} short steps", { n: screens.length })}</h2>
          <ol>{screens.map((x, i) => <li key={x.key}><button type="button" data-done={done.includes(x.id) || undefined} onClick={() => go(i)}><i aria-hidden="true">{done.includes(x.id) ? <Tick /> : i + 1}</i><span><strong>{x.title}{done.includes(x.id) && <span className="sr-only">{say(", done")}</span>}</strong><span>{x.hint ?? x.ask}</span></span><Arrow /></button></li>)}</ol>
        </section>
        {children}
      </div>
      {s && <div className="focus-bar">
        <button type="button" aria-label={say(at ? "Previous step" : "Back")} onClick={() => (warm ? setWarm(false) : go(at - 1))}><Arrow back /></button>
        <nav aria-label={say("Steps")}>
          <ol>{screens.map((x, i) => <li key={x.key}><button type="button" aria-label={`${i + 1}. ${x.title}`} aria-current={i === at ? "step" : undefined} data-on={i < at || undefined} onClick={() => { if (i !== at) go(i); }}><i aria-hidden="true" /><span aria-hidden="true">{x.title}</span></button></li>)}</ol>
          <p aria-hidden="true"><strong>{warm ? say("Warm-up") : s.title}</strong> {say("{n} of {all}", { n: at + 1, all: screens.length })}</p>
        </nav>
        <button type="button" aria-label={say("Close")} onClick={() => go(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
      </div>}
      {s && warm && <section className="focus" data-key="words"><h2 data-ask tabIndex={-1}>{say("First, a short warm-up")}</h2><Warm slug={slug} words={words} onEnd={() => setWarm(false)} /><p className="focus-skip"><button type="button" onClick={() => { markToday(slug); setWarm(false); }}>{say("Skip today")}</button></p></section>}
      {screens.map((x, i) => (
        <section key={x.key} className="focus" data-key={x.key} hidden={i !== at || warm} aria-labelledby={`ask-${x.key}`}>
          <h2 id={`ask-${x.key}`} data-ask tabIndex={-1}>{x.ask}</h2>
          <Flow.Provider value={i === at ? { name: next?.title ?? "", go: finish } : null}>{x.body}</Flow.Provider>
          {x.lazy && seen.includes(x.key) && x.lazy}
          {x.more}
          {x.key === "words" ? <p className="focus-skip"><button type="button" onClick={() => go(at + 1)}>{say("Skip")}</button></p>
            : <p className="focus-next"><button type="button" className="button" onClick={finish}>{hop && i === at && <Burst />}<span>{forward}</span>{next && <Arrow />}</button></p>}
        </section>
      ))}
    </div>
  );
}

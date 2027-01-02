"use client";
import { useState } from "react";
import { useDone } from "@/lib/progress";
import { useSay } from "@/lib/say";

/** The six words that open a skill. Marked in yellow while they are new, each explained with one tap. */
export function FirstWords({ words, slug }: { words: [word: string, means: string][]; slug?: string }) {
  const say = useSay(), done = useDone(), [on, setOn] = useState(0);
  return (
    <section className="first-words" aria-label={say("Six words first")}>
      <p className="first-words-say">{say("Six words first")}</p>
      <div className="first-words-list">{words.map(([w], i) => <button key={w} type="button" aria-pressed={i === on} data-known={(slug && done.includes(`word/${slug}/${w.toLowerCase()}`)) || undefined} onClick={() => setOn(i)}><mark>{w}</mark></button>)}</div>
      <div className="first-words-mean" aria-live="polite">{words.map(([w, m], i) => <p key={w} data-on={i === on || undefined}><b>{w}.</b> {m}</p>)}</div>
    </section>
  );
}

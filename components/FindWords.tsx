"use client";
import "@/app/styles/skill.css";
import { useEffect, useRef, useState } from "react";
import { useSay } from "@/lib/say";

/** Looks through the words that are already on the page. Nothing is loaded for it. */
export function FindWords({ total }: { total: number }) {
  const say = useSay(), input = useRef<HTMLInputElement>(null), [term, setTerm] = useState(""), [n, setN] = useState(total);
  useEffect(() => {
    const box = input.current!.closest(".glossary")!, q = term.trim().toLowerCase(); let hits = 0;
    box.querySelectorAll<HTMLElement>("section[data-letter]").forEach((s) => {
      let here = 0; s.querySelectorAll<HTMLElement>("dl > div").forEach((d) => { const ok = !q || d.textContent!.toLowerCase().includes(q); d.hidden = !ok; if (ok) here++; });
      s.hidden = !here; hits += here; box.querySelector<HTMLElement>(`nav a[href="#${s.id}"]`)?.toggleAttribute("data-off", !here);
    });
    const t = setTimeout(() => setN(hits), 0); return () => clearTimeout(t);
  }, [term]);
  const clear = () => { setTerm(""); input.current?.focus(); };
  return (
    <div className="find-words">
      <label><span className="sr-only">{say("Find a word")}</span><input ref={input} type="search" value={term} onChange={(e) => setTerm(e.target.value)} placeholder={say("Find a word")} autoComplete="off" /></label>
      {term && <button type="button" className="button quiet" onClick={clear}>{say("Show all words")}</button>}
      <p role="status">{term && (n ? say("{n} of {all} words", { n, all: total }) : say("No word matches. Try a shorter one."))}</p>
    </div>
  );
}

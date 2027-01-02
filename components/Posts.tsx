"use client";
import { useState } from "react";
import { CopyLine, PromptDo } from "@/components/PromptBits";
import { ask, goals, posts } from "@/content/posts";

const big = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** 23 kinds of posts with the words of the visitor in them. */
export function Posts() {
  const [on, setOn] = useState(0), [a, setA] = useState(""), [b, setB] = useState(""), thing = a.trim() || "learning guitar", person = b.trim() || "beginners";
  const parts = (s: string) => s.split(/(\{thing\}|\{person\})/).map((p, i, l) => { const w = p === "{thing}" ? thing : p === "{person}" ? person : ""; return w ? { w: i === 1 && !l[0] ? big(w) : w, own: true } : { w: p, own: false }; }).filter((x) => x.w);
  return (
    <>
      <div className="post-you"><label>What is it about?<input value={a} maxLength={50} placeholder="learning guitar" onChange={(e) => setA(e.target.value)} /></label><label>Who is it for?<input value={b} maxLength={50} placeholder="beginners" onChange={(e) => setB(e.target.value)} /></label></div>
      <div className="chips" role="group" aria-label="What do you want?">{goals.map(([n], i) => <button key={n} type="button" aria-pressed={on === i} onClick={() => setOn(i)}>{n}<small>{posts.filter((p) => p.goal === i).length}</small></button>)}</div>
      <p className="post-goal" role="status">{goals[on][1]}</p>
      {goals.map(([n], i) => <ul key={n} className="post-list" hidden={on !== i} aria-label={n}>{posts.filter((p) => p.goal === i).map((p) => <li key={p.id}><h3>{p.name}</h3><p>{p.what}</p><q>{parts(p.line).map((x, k) => (x.own ? <b key={k}>{x.w}</b> : x.w))}</q><p className="fine">{p.care}</p><p className="post-act"><CopyLine text={parts(p.line).map((x) => x.w).join("")} label="Copy the line" /></p></li>)}</ul>)}
      <section className="ready-first" aria-labelledby="plan"><h2 id="plan">Let your AI plan two weeks</h2><pre>{ask(thing, person)}</pre><PromptDo text={ask(thing, person)} name="Two weeks of posts" from="posts" /></section>
    </>
  );
}

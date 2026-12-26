"use client";
import { useState } from "react";
import { useCopy } from "@/components/CopyBox";
import { Mini } from "@/components/Mini";
import { tutorText, type Subject } from "@/content/people/subjects";

const levels = [["new", "New to this", "I am new to this subject. Use simple words and explain each term once."], ["class", "I study it", "I study this subject. Test me first and skip what I can already explain."], ["work", "I use it at work", "I use this subject at work. Connect each idea to a real task of mine."]] as const;
/** One prompt that turns any AI into a tutor for this subject. */
export function Tutor({ t }: { t: Subject["tutor"] }) {
  const { copy, word } = useCopy(), [level, setLevel] = useState<string>("new"), [time, setTime] = useState(3), [open, setOpen] = useState(false);
  const text = tutorText(t, levels.find((l) => l[0] === level)![2], time);
  return (
    <section className="teacher" aria-labelledby="teacher">
      <h2 id="teacher">One prompt. Your own tutor.</h2>
      <div className="teacher-pick">
        <label><span>Where are you now?</span><select value={level} onChange={(e) => setLevel(e.target.value)}>{levels.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label>
        <label><span>Hours a week</span><select value={time} onChange={(e) => setTime(+e.target.value)}>{[1, 3, 6].map((h) => <option key={h} value={h}>{h}</option>)}</select></label>
      </div>
      <button type="button" className="teacher-go" onClick={() => copy(text)} aria-live="polite"><span>{word === "Copied" ? "Copied. Now paste it" : word === "Copy" ? "Copy the tutor" : word}<small>Into Claude, ChatGPT or Gemini</small></span></button>
      <p className="teacher-what">{t.stages.split("; ").length} stages. It asks, waits, and never writes your essay. <Mini icon="eye" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Hide the prompt" : "Read the prompt"}</Mini></p>
      {open && <pre tabIndex={0}>{text}</pre>}
    </section>
  );
}

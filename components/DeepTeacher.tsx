"use client";
import { Mini } from "@/components/Mini";
import { useState } from "react";
import { useCopy } from "@/components/CopyBox";
import { Qube } from "@/components/Qube";
import { teacherText } from "@/content/deep/tools";
import type { Deep } from "@/content/deep/types";

const levels = [["new", "New to this", "I am new to this field. Teach the basics I need, but only when the next step needs them."], ["some", "I know a little", "I know some basics, but I have never finished a real project. Skip what I can already do, unless I fail a check."], ["built", "I have built one", "I have built something small in this field. Test me first and skip what I can already explain."]] as const;
export function DeepTeacher({ t }: { t: Deep["teacher"] }) {
  const { copy, word } = useCopy(), [level, setLevel] = useState<string>("some"), [time, setTime] = useState(2), [open, setOpen] = useState(false);
  const text = teacherText(t, levels.find((l) => l[0] === level)![2], time);
  return (
    <section className="teacher" aria-labelledby="teacher">
      <h2 id="teacher">One prompt. Your own teacher.</h2>
      <div className="teacher-pick">
        <label><span>Where are you now?</span><select value={level} onChange={(e) => setLevel(e.target.value)}>{levels.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label>
        <label><span>Hours a day</span><select value={time} onChange={(e) => setTime(+e.target.value)}>{[1, 2, 4].map((h) => <option key={h} value={h}>{h}</option>)}</select></label>
      </div>
      <button type="button" className="teacher-go" onClick={() => copy(text)} aria-live="polite"><Qube size={56} mood={word === "Copied" ? "happy" : "calm"} /><span>{word === "Copied" ? "Copied. Now paste it" : word === "Copy" ? "Copy the teacher" : word}<small>Into Claude, ChatGPT or Gemini</small></span></button>
      <p className="teacher-what">{t.stages.length} stages and one real project. It breaks your work on purpose, and you repair it. <Mini icon="eye" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Hide the prompt" : "Read the prompt"}</Mini></p>
      {open && <pre tabIndex={0}>{text}</pre>}
    </section>
  );
}

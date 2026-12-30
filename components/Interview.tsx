"use client";
import "@/app/styles/skill.css";
import { useState } from "react";
import { CopyBox } from "@/components/CopyBox";
import { openRead } from "@/components/Reader";
import { interview, mock } from "@/content/backend/practice";

const groups = [...new Set(interview.map((x) => x.group))];
/** Say it first, then compare. The person ticks what they really said. */
export function Interview() {
  const [at, setAt] = useState(0), [open, setOpen] = useState(false), [said, setSaid] = useState<string[]>([]), x = interview[at], next = (at + 1) % interview.length;
  const go = (i: number) => { setAt(i); setOpen(false); setSaid([]); };
  return (
    <div className="iv">
      <div className="iv-groups" role="group" aria-label="Kind of question">{groups.map((g) => <button key={g} type="button" className="pill" aria-pressed={g === x.group} onClick={() => go(interview.findIndex((y) => y.group === g))}>{g}</button>)}</div>
      <div className="iv-card">
        <p className="iv-n">Question {at + 1} of {interview.length}</p>
        <h3>{x.q}</h3>
        {!open && <><p>Answer out loud, in about a minute. Then compare.</p><p className="iv-go"><button type="button" className="button" onClick={() => setOpen(true)}>I have answered</button><button type="button" className="button quiet" onClick={() => go(next)}>Another one</button></p></>}
        {open && <>
          <p>A good answer has these four. Tick what you said.</p>
          <ul>{x.good.map((g) => <li key={g}><label><input type="checkbox" checked={said.includes(g)} onChange={() => setSaid(said.includes(g) ? said.filter((s) => s !== g) : [...said, g])} /><span>{g}</span></label></li>)}</ul>
          <p role="status" className="iv-score"><b>{said.length} of {x.good.length}.</b> {said.length === x.good.length ? "Strong. Now the harder one:" : said.length > 1 ? "A good start. They may then ask:" : "Read the idea, then try again tomorrow. They may then ask:"} {x.more}</p>
          <p className="iv-go"><button type="button" className="button" onClick={() => go(next)}>Next question</button><button type="button" className="button quiet" onClick={() => openRead(x.read, [x.read])}>Read the idea</button></p>
        </>}
      </div>
      <h3 className="sub">Then practise with an AI</h3>
      <CopyBox label="A full practice interview" text={mock} />
    </div>
  );
}

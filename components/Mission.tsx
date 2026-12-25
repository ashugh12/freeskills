"use client";
import { useState } from "react";
import { Burst } from "@/components/Burst";
import type { Round } from "@/content/fields";
import { markDone } from "@/lib/progress";

export function Mission({ id, rounds }: { id: string; rounds: Round[] }) {
  const [round, setRound] = useState(0);
  const [tried, setTried] = useState<number[]>([]);
  const [first, setFirst] = useState(0);
  const r = rounds[round];
  const found = tried.includes(r.wrong);
  const last = round === rounds.length - 1;

  function pick(i: number) {
    if (found || tried.includes(i)) return;
    setTried([...tried, i]);
    if (i === r.wrong) {
      if (tried.length === 0) setFirst(first + 1);
      if (last) markDone(id);
    }
  }
  return (
    <div className="mission">
      <p className="mission-round">Round {round + 1} of {rounds.length}</p>
      <dl>
        <div><dt>Given</dt><dd>{r.given}</dd></div>
        <div><dt>Question</dt><dd>{r.ask}</dd></div>
      </dl>
      <p className="mission-ask" id={`${id}-ask`}>The AI wrote three sentences. Tap the one that is wrong.</p>
      <ul key={round} aria-labelledby={`${id}-ask`}>
        {r.reply.map((sentence, i) => {
          const state = i === r.wrong && found ? "caught" : tried.includes(i) ? "fine" : "";
          return (
            <li key={sentence}>
              <button type="button" className={state} aria-disabled={found || tried.includes(i)} onClick={() => pick(i)}>
                <span>{sentence}</span>
                {state === "fine" && <b>This one is true</b>}
                {state === "caught" && <b>Caught</b>}
              </button>
            </li>
          );
        })}
      </ul>
      <div role="status" className="mission-result">
        {found && (
          <>
            <p><b>{tried.length === 1 ? "First try." : "You found it."}</b> {r.why}</p>
            {last ? <p>That is the job: read closely, find the mistake and say why. You caught {first} of {rounds.length} on the first try.</p> : null}
          </>
        )}
      </div>
      {found && !last && <button type="button" className="button" onClick={() => { setRound(round + 1); setTried([]); }}>Next round</button>}
      {found && last && <a className="button" href="#map">See your map</a>}
      {found && last && <Burst />}
    </div>
  );
}

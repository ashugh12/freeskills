"use client";
import { useState } from "react";
import type { Round } from "@/content/fields";

export function Mission({ id, rounds }: { id: string; rounds: Round[] }) {
  const [round, setRound] = useState(0);
  const [tried, setTried] = useState<number[]>([]);
  const r = rounds[round];
  const found = tried.includes(r.wrong);
  const last = round === rounds.length - 1;

  function pick(i: number) {
    if (found || tried.includes(i)) return;
    setTried([...tried, i]);
  }
  return (
    <div className="mission">
      <p className="mission-round">Example {round + 1} of {rounds.length}</p>
      <dl>
        <div><dt>Given</dt><dd>{r.given}</dd></div>
        <div><dt>Question</dt><dd>{r.ask}</dd></div>
      </dl>
      <p className="mission-ask" id={`${id}-ask`}>The AI wrote three sentences. Which one is wrong?</p>
      <ul key={round} aria-labelledby={`${id}-ask`}>
        {r.reply.map((sentence, i) => {
          const state = i === r.wrong && found ? "caught" : tried.includes(i) ? "fine" : "";
          return (
            <li key={sentence}>
              <button type="button" className={state} aria-disabled={found || tried.includes(i)} onClick={() => pick(i)}>
                <span>{sentence}</span>
                {state === "fine" && <b>This one is true</b>}
                {state === "caught" && <b>This is the mistake</b>}
              </button>
            </li>
          );
        })}
      </ul>
      <div role="status" className="mission-result">
        {found && (
          <>
            <p><b>Yes.</b> {r.why}</p>
            {last ? <p>That is the job: read closely, find the mistake and say why.</p> : null}
          </>
        )}
      </div>
      {found && !last && <button type="button" className="button" onClick={() => { setRound(round + 1); setTried([]); }}>Next example</button>}
    </div>
  );
}

"use client";
import { useState } from "react";
import Link from "@/components/Go";
import type { Method, Target } from "@/content/evaluation";

const price = ["", "Cheap", "Some work", "Expensive"];
/** All methods are in the page from the start. The buttons only hide those that do not fit. */
export function Methods({ methods, targets }: { methods: Method[]; targets: { id: Target; name: string }[] }) {
  const [on, setOn] = useState<Target | "">(""), shown = methods.filter((m) => !on || m.for.includes(on));
  return (
    <>
      <div className="chips" role="group" aria-label="What do you want to test?">
        <button type="button" aria-pressed={!on} onClick={() => setOn("")}>Everything</button>
        {targets.map((t) => <button key={t.id} type="button" aria-pressed={on === t.id} onClick={() => setOn(t.id)}>{t.name}</button>)}
      </div>
      <p className="methods-count" role="status">{shown.length} methods</p>
      <ul className="methods">{shown.map((m) => <li key={m.id} id={m.id}>
        <h2>{m.name}</h2>{m.also && <p className="methods-also">{m.also}</p>}
        <p className="methods-ask">{m.asks}</p>
        <dl><div><dt>Use it when</dt><dd>{m.use}</dd></div><div><dt>It misleads when</dt><dd>{m.lies}</dd></div></dl>
        <p className="methods-end"><span>{price[m.cost]}</span><Link href={m.read[1]}>{m.read[0]}</Link></p>
      </li>)}</ul>
    </>
  );
}

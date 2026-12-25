"use client";
import { useId, useState } from "react";

/** Interactive figures. Every number shown is calculated, never hand-written. */

function Slider({ label, value, shown, min, max, step, onChange }: {
  label: string; value: number; shown: string; min: number; max: number; step: number; onChange: (n: number) => void;
}) {
  const id = useId();
  return (
    <div className="slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{shown}</output>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={shown} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

function LearningRate() {
  const [rate, setRate] = useState(0.12);
  // Loss is w squared, so its gradient is 2w.
  const path = [-2.6];
  for (let i = 0; i < 12; i++) path.push(path[i] - rate * 2 * path[i]);
  const x = (w: number) => 250 + w * 78;
  const y = (w: number) => 214 - w * w * 24;
  const visible = path.filter((w) => Math.abs(w) <= 2.95);
  const curve = Array.from({ length: 61 }, (_, i) => -3 + i / 10).map((w) => `${x(w)},${y(w)}`).join(" ");
  const last = path[12];
  const verdict =
    rate > 1 ? "Each step lands higher than the last. Training has blown up."
    : rate === 1 ? "It jumps from side to side forever and never gets lower."
    : rate > 0.5 ? "It overshoots the bottom each time, then settles."
    : rate === 0.5 ? "One step to the bottom. Real loss curves are never this tidy."
    : Math.abs(last) > 0.4 ? "Too cautious. Twelve steps in, it is still on the slope."
    : "Steady progress. It reaches the bottom without overshooting.";
  return (
    <>
      <svg viewBox="0 0 500 236" role="img" aria-label={`Gradient descent on a curve. ${verdict}`}>
        <polyline className="axis" points={curve} />
        <polyline className="trail" points={visible.map((w) => `${x(w)},${y(w)}`).join(" ")} />
        {visible.map((w, i) => <circle key={i} className="dot" cx={x(w)} cy={y(w)} r={i === 0 ? 7 : 5} />)}
      </svg>
      <Slider label="Learning rate" value={rate} shown={rate.toFixed(2)} min={0.01} max={1.1} step={0.01} onChange={setRate} />
      <p className="verdict" aria-live="polite">{verdict}</p>
    </>
  );
}

function Bars({ rows, wide }: { wide?: boolean; rows: { name: string; value: number; shown: string }[] }) {
  return (
    <ul className={wide ? "bars wide" : "bars"}>
      {rows.map((r) => (
        <li key={r.name}><span>{r.name}</span><i><b style={{ width: `${r.value * 100}%` }} /></i><span>{r.shown}</span></li>
      ))}
    </ul>
  );
}

function Temperature() {
  const [t, setT] = useState(1);
  const words: [string, number][] = [["tool", 3], ["agent", 2.2], ["result", 1.6], ["user", 0.8], ["banana", -1]];
  const raw = words.map(([, score]) => Math.exp(score / t));
  const total = raw.reduce((a, b) => a + b);
  const rows = words.map(([name], i) => ({ name, value: raw[i] / total, shown: `${((raw[i] / total) * 100).toFixed(raw[i] / total < 0.01 ? 1 : 0)}%` }));
  return (
    <>
      <p className="figure-lead">The assistant calls the …</p>
      <Bars rows={rows} />
      <Slider label="Temperature" value={t} shown={t.toFixed(1)} min={0.2} max={3} step={0.1} onChange={setT} />
      <p className="verdict" aria-live="polite">
        {t < 0.6 ? "Nearly always the same word." : t > 1.8 ? "Even “banana” gets a real chance." : "The favourite usually wins, but not every time."}
      </p>
    </>
  );
}

function Cosine() {
  const [angle, setAngle] = useState(25);
  const [length, setLength] = useState(0.7);
  const rad = (angle * Math.PI) / 180;
  const score = Math.cos(rad);
  const tip = (a: number, n: number) => [250 + Math.cos(a) * n * 180, 206 - Math.sin(a) * n * 180];
  const [bx, by] = tip(rad, length);
  return (
    <>
      <svg viewBox="0 0 500 232" role="img" aria-label={`Two vectors ${angle} degrees apart. Cosine similarity ${score.toFixed(2)}.`}>
        <line className="axis" x1="50" x2="450" y1="206" y2="206" />
        <line className="vector a" x1="250" y1="206" x2="430" y2="206" />
        <line className="vector b" x1="250" y1="206" x2={bx} y2={by} />
        <circle className="dot ink" cx="430" cy="206" r="6" />
        <circle className="dot" cx={bx} cy={by} r="6" />
      </svg>
      <p className="figure-number">{Math.abs(score) < 0.005 ? "0.00" : score.toFixed(2)} <span>cosine similarity</span></p>
      <Slider label="Angle" value={angle} shown={`${angle}°`} min={0} max={180} step={1} onChange={setAngle} />
      <Slider label="Length of the blue vector" value={length} shown={length.toFixed(1)} min={0.3} max={1} step={0.1} onChange={setLength} />
      <p className="verdict">Change the length and the score stays put. Only the direction counts.</p>
    </>
  );
}

const searches = [
  { name: "refund time", docs: ["Pricing", "Refunds", "Billing"] },
  { name: "money back how long", docs: ["Refunds", "Billing", "Terms"] },
  { name: "return payment delay", docs: ["Refunds", "Pricing", "Contact"] },
];

function Fusion() {
  const [on, setOn] = useState([true, false, false]);
  const scores = new Map<string, number>();
  searches.forEach((s, i) => on[i] && s.docs.forEach((d, p) => scores.set(d, (scores.get(d) ?? 0) + 1 / (60 + p + 1))));
  const ranked = [...scores].sort((a, b) => b[1] - a[1]);
  const top = 3 / 61;
  return (
    <>
      <div className="toggles" role="group" aria-label="Searches to combine">
        {searches.map((s, i) => (
          <label key={s.name}>
            <input type="checkbox" checked={on[i]} onChange={() => setOn(on.map((v, j) => (j === i ? !v : v)))} />
            <span><b>{s.name}</b>{s.docs.join(", ")}</span>
          </label>
        ))}
      </div>
      <Bars rows={ranked.map(([name, v]) => ({ name, value: v / top, shown: v.toFixed(3) }))} />
      <p className="verdict" aria-live="polite">
        {ranked.length === 0 ? "Turn on a search to see its ranking."
          : ranked[0][0] === "Refunds" ? "Refunds is first, because it ranks high in the searches you turned on."
          : "Pricing is first. Turn on the other searches and watch Refunds overtake it."}
      </p>
    </>
  );
}

function Compounding() {
  const [rate, setRate] = useState(95);
  const [steps, setSteps] = useState(10);
  const chance = (rate / 100) ** steps;
  const filled = Math.round(chance * 100);
  return (
    <>
      <p className="figure-number">{Math.round(chance * 100)} <span>of 100 runs finish correctly</span></p>
      <div className="runs" aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <i key={i} className={i < filled ? "on" : ""} />)}</div>
      <Slider label="Each step works" value={rate} shown={`${rate}%`} min={80} max={100} step={1} onChange={setRate} />
      <Slider label="Steps in a row" value={steps} shown={String(steps)} min={1} max={30} step={1} onChange={setSteps} />
      <p className="verdict">This assumes steps fail independently and nothing catches the error. A check that catches mistakes changes the picture.</p>
    </>
  );
}

function Reliability() {
  const [rate, setRate] = useState(75);
  const [k, setK] = useState(3);
  const p = rate / 100;
  const any = 1 - (1 - p) ** k;
  const all = p ** k;
  const show = (n: number) => `${Math.round(n * 100)}%`;
  return (
    <>
      <Bars wide rows={[
        { name: "At least one works", value: any, shown: show(any) },
        { name: "Every one works", value: all, shown: show(all) },
      ]} />
      <Slider label="One attempt works" value={rate} shown={`${rate}%`} min={10} max={100} step={1} onChange={setRate} />
      <Slider label="Attempts" value={k} shown={String(k)} min={1} max={10} step={1} onChange={setK} />
      <p className="verdict" aria-live="polite">
        {k === 1 ? "With one attempt, both numbers are the same."
          : `The same agent looks like ${show(any)} or ${show(all)}. The first is pass@${k}, the second is pass^${k}.`}
      </p>
    </>
  );
}

function ErrorBars() {
  const [n, setN] = useState(50);
  const systems: [string, number][] = [["System A", 0.7], ["System B", 0.74]];
  const spans = systems.map(([name, score]) => {
    const margin = 1.96 * Math.sqrt((score * (1 - score)) / n);
    return { name, score, low: score - margin, high: Math.min(1, score + margin) };
  });
  const apart = spans[0].high < spans[1].low;
  const at = (v: number) => `${((v - 0.5) / 0.5) * 100}%`;
  return (
    <>
      <ul className="bars spans">
        {spans.map((s) => (
          <li key={s.name}>
            <span>{s.name}</span>
            <i><b style={{ left: at(Math.max(0.5, s.low)), width: `${((s.high - Math.max(0.5, s.low)) / 0.5) * 100}%` }} /><em style={{ left: at(s.score) }} /></i>
            <span>{Math.round(s.score * 100)}%</span>
          </li>
        ))}
      </ul>
      <Slider label="Number of tasks" value={n} shown={n.toLocaleString("en")} min={50} max={4000} step={50} onChange={setN} />
      <p className="verdict" aria-live="polite">
        {apart ? "The ranges no longer touch, so B really does look better." : "The ranges overlap. You cannot call a winner from these two scores alone."}
      </p>
    </>
  );
}

const figures = {
  "eval-engineer/agent-evals": { title: "One agent, two very different scores", Body: Reliability },
  "benchmark-engineer/error-bars": { title: "How many tasks until B is clearly better?", Body: ErrorBars },
  "introduction-to-deep-learning": { title: "Find the learning rate that works", Body: LearningRate },
  "introduction-to-nlp": { title: "Turn the temperature up", Body: Temperature },
  "text-embeddings": { title: "Change the angle, then the length", Body: Cosine },
  "rag-fusion": { title: "Combine three searches", Body: Fusion },
  "agentic-ai": { title: "See how small errors add up", Body: Compounding },
};

export function Figure({ slug }: { slug: string }) {
  const figure = figures[slug as keyof typeof figures];
  if (!figure) return null;
  return (
    <figure className="figure">
      <figcaption>{figure.title}</figcaption>
      <figure.Body />
    </figure>
  );
}

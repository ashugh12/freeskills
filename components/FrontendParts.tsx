"use client";
import { Row } from "@/components/Row";
import { useLangNow, useSay } from "@/lib/say";
import { Away } from "@/components/Away";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CopyBox, useCopy } from "@/components/CopyBox";
import { openRead, readId } from "@/components/Reader";
import type { Card } from "@/content/frontend/types";
import type { Lib, sizes as Sizes } from "@/content/frontend/tools";
import { TreasurePath } from "@/components/TreasurePath";
import { fullPrompt } from "@/lib/full-prompt";
import { useDone } from "@/lib/progress";

const P: Record<string, string> = {
  journey: "M4 16h20M18 9l7 7-7 7M4 9v14", api: "M12 6l-9 10 9 10M20 6l9 10-9 10", data: "M5 8v16c0 2 5 4 11 4s11-2 11-4V8M16 4c6 0 11 2 11 4s-5 4-11 4S5 10 5 8s5-4 11-4zM5 16c0 2 5 4 11 4s11-2 11-4", identity: "M8 14V9a8 8 0 0 1 16 0v5M5 14h22v14H5zM16 20v3", speed: "M18 3L7 18h8l-2 11 12-16h-9z", later: "M16 4a12 12 0 1 0 .1 0M16 9v8l5 3", scale: "M4 28h5v-6H4zM13 28h5V15h-5zM22 28h5V5h-5z", fail: "M16 4l13 23H3zM16 13v6M16 23h.1", debug: "M16 11a7 8 0 1 0 .1 0M16 11v16M11 6l3 5M21 6l-3 5M3 14l6 2M29 14l-6 2M3 26l7-3M29 26l-7-3", ship: "M3 20h26l-4 8H7zM7 20v-7h18v7M13 13V5h6v8", "with-ai": "M7 12h18v14H7zM16 6v6M12 18v2M20 18v2M3 17v5M29 17v5",
  read: "M4 6c5-1 9 0 12 3 3-3 7-4 12-3v19c-5-1-9 0-12 3-3-3-7-4-12-3zM16 9v19", watch: "M4 6h24v18H4zM13 11l7 4-7 4zM10 28h12", talk: "M3 5h17v11H10l-4 4v-4H3zM13 20h5l4 4v-4h7V10h-5", far: "M6 28V6M6 8h12l-3 4 3 4H6M12 28h14", shelf: "M4 5v23M28 5v23M4 15h24M4 27h24M9 7v8M13 7v8M18 8l3 7M9 19v8M15 21h8v6",
  people: "M9 11a4 4 0 1 0 .1 0M3 25c0-5 3-8 6-8s6 3 6 8M22 9a4 4 0 1 0 .1 0M18 17c6-3 11 1 11 8", eye: "M2 16c5-9 23-9 28 0-5 9-23 9-28 0zM16 12a4 4 0 1 0 .1 0", prompt: "M4 6h24v15H14l-6 6v-6H4zM9 11h14M9 16h8", page: "M4 5h24v22H4zM4 11h24M8 8h.1", apps: "M4 4h10v10H4zM18 4h10v10H18zM4 18h10v10H4zM23 18v10M18 23h10",
  motion: "M3 24c6-20 9 2 13-8s6-9 13-8M25 4l4 4-4 4", fast: "M4 24a13 13 0 1 1 24 0M16 22l7-9", everyone: "M16 5a2.500 2.500 0 1 0 .1 0M6 12l10 2 10-2M16 14v7M16 21l-5 8M16 21l5 8", search: "M14 5a9 9 0 1 0 .1 0M21 21l8 8", "ai-search": "M16 3l3 10 10 3-10 3-3 10-3-10-10-3 10-3z", ready: "M16 3l11 4v8c0 8-5 12-11 14C10 27 5 23 5 15V7zM11 16l4 4 7-8",
  stack: "M16 4l12 6-12 6-12-6zM4 16l12 6 12-6M4 22l12 6 12-6", weight: "M8 28h16l3-17H5zM16 11a4 4 0 1 0-.1 0", bot: "M6 11h20v15H6zM16 5v6M11 17v2M21 17v2M2 17v4M30 17v4", repo: "M9 6v20M9 20c12 0 14-4 14-9M9 4a2 2 0 1 0 .1 0M9 25a2 2 0 1 0 .1 0M23 8a2 2 0 1 0 .1 0",
  paid: "M3 9h26v15H3zM16 12.500a4 4 0 1 0 .1 0M7 13v.1M25 20v.1", words: "M4 25l7-18 7 18M6.500 19.500h9M20 8h8l-8 11h8M20 25h8", path: "M4 27h8v-7h8v-7h8M24 13V4l5 3-5 3", hired: "M4 11h24v16H4zM11 11V6h10v5M4 18h24",
  docs: "M7 3h13l6 6v20H7zM20 3v6h6M12 15h9M12 20h9M12 25h5",
  think: "M11 24h10M12 28h8M10 19a9 9 0 1 1 12 0c-1 1-1 2-1 5H11c0-3 0-4-1-5z", make: "M5 27l12-12M14 6l12 12 3-3L17 3zM3 25l4 4", join: "M12 20l8-8M14 9l3-3a6 6 0 0 1 9 9l-3 3M18 23l-3 3a6 6 0 0 1-9-9l3-3", compete: "M9 4h14v9a7 7 0 0 1-14 0zM9 7H4c0 5 2 7 5 7M23 7h5c0 5-2 7-5 7M16 20v5M10 28h12",
  seed: "M16 28c-7 0-9-5-9-9 0-7 9-15 9-15s9 8 9 15c0 4-2 9-9 9z", leaf: "M16 29V14M16 19C7 19 4 13 4 7c8 0 12 4 12 12zM16 15c0-6 4-9 12-9 0 7-4 10-12 10", tree: "M16 29v-9M16 3l9 12h-5l6 7H6l6-7H7z", pen: "M5 27l2-8L21 5l6 6-14 14zM18 8l6 6", star: "M16 3l4 9 9 1-7 6 2 10-8-5-8 5 2-10-7-6 9-1z",
  patterns: "M6 8h6v6H6zM20 8h6v6h-6zM13 20h6v6h-6zM12 11h8M10 14l4 6M22 14l-4 6", memory: "M7 9c0-5 18-5 18 0v14c0 5-18 5-18 0zM7 9c0 5 18 5 18 0M7 16c0 5 18 5 18 0", hands: "M11 17V8a2 2 0 0 1 4 0v7M15 14V6a2 2 0 0 1 4 0v9M19 15V9a2 2 0 0 1 4 0v10c0 5-3 8-7 8s-6-2-8-6l-2-4c1-2 3-1 5 1", coding: "M12 10l-6 6 6 6M20 10l6 6-6 6M18 7l-4 18", wide: "M16 5a11 11 0 1 0 0 22 11 11 0 0 0 0-22zM5 16h22M16 5c5 6 5 16 0 22M16 5c-5 6-5 16 0 22", interview: "M5 7h16v11H12l-5 4v-4H5zM24 12h3v11h-2v3l-4-3h-7",
};
export const Icon = ({ id }: { id: string }) => <svg className="ico" viewBox="0 0 32 32" aria-hidden="true"><path d={P[id]} /></svg>;

/** A few parts of one step. Only one is open. */
export function Rooms({ rooms }: { rooms: { id: string; name: string; body: ReactNode }[] }) {
  const say = useSay();
  const [at, setAt] = useState(0);
  return (
    <div className="rooms">
      <div className="rooms-pick" role="group" aria-label={say("Parts of this step")}>{rooms.map((r, i) => <button key={r.id} type="button" aria-pressed={i === at} onClick={() => setAt(i)}><Icon id={r.id} /><span>{r.name}</span></button>)}</div>
      {rooms.map((r, i) => <div key={r.id} hidden={i !== at} className="room">{r.body}</div>)}
    </div>
  );
}


type PackCards = { id: string; name: string; line: string; cards: Card[] };
/** One pack of cards at a time. The next one waits, closed. */
export function Packs({ packs }: { packs: PackCards[] }) {
  const say = useSay();
  const done = useDone();
  const full = (p: PackCards) => p.cards.every((c) => done.includes(readId(c.slug)));
  const [pick, setPick] = useState<number | null>(null);
  const first = packs.findIndex((p) => !full(p)), at = pick ?? (first < 0 ? packs.length - 1 : first), p = packs[at], next = packs[at + 1];
  const total = packs.reduce((n, x) => n + x.cards.length, 0), read = packs.flatMap((x) => x.cards).filter((c) => done.includes(readId(c.slug))).length;
  const top = useRef<HTMLDivElement>(null);
  return (
    <div className="packs" ref={top}>
      <div className="packs-row" role="group" aria-label={say("Packs")}>{packs.map((x, i) => <button key={x.id} type="button" title={x.name} aria-label={`${x.name}${full(x) ? ", finished" : ""}`} aria-pressed={i === at} data-full={full(x)} onClick={() => setPick(i)}><Icon id={x.id} /></button>)}</div>
      <div className="packs-head"><h3>{p.name}</h3><p>{p.line}</p></div>
      <TreasurePath key={p.id} stops={p.cards.map((c) => ({ ...c, read: done.includes(readId(c.slug)) }))} onOpen={(slug) => openRead(slug, p.cards.map((x) => x.slug))} next={next?.name} onNext={next && (() => { setPick(at + 1); top.current?.scrollIntoView({ block: "nearest" }); })} />
      <p className="packs-count" role="status">{read ? say("{n} of {all} read. Three a day is a good pace.", { n: read, all: total }) : say("{n} short reads in {packs} packs. Three a day is a good pace.", { n: total, packs: packs.length })}</p>
    </div>
  );
}

/** Tap one library: what it stands on and what stands on it light up. */
export function Stack({ libs, start = "shadcn" }: { libs: Lib[]; start?: string }) {
  const say = useSay();
  const [on, setOn] = useState(start);
  const by = (id: string) => libs.find((l) => l.id === id)!;
  const below = (id: string): string[] => by(id).on.flatMap((x) => [x, ...below(x)]), above = libs.filter((l) => below(l.id).includes(on)).map((l) => l.id), under = below(on), l = by(on);
  const rows = [...new Set(libs.map((x) => x.row))].sort((a, b) => b - a);
  return (
    <div className="stack">
      <div className="stack-rows">{rows.map((r) => <div key={r}>{libs.filter((x) => x.row === r).map((x) => <button key={x.id} type="button" aria-pressed={x.id === on} data-link={under.includes(x.id) ? "under" : above.includes(x.id) ? "above" : undefined} onClick={() => setOn(x.id)}>{x.name}</button>)}</div>)}</div>
      <div className="stack-info" role="status">
        <h3>{l.name}</h3><p>{l.job}</p>
        <p className="stack-on">{l.on.length ? <>{say("Stands on")}{" "}<b>{l.on.map((x) => by(x).name).join(say(" and "))}</b>.</> : say("The ground floor.")} {above.length > 0 && say(above.length === 1 ? "1 other here needs it." : "{n} others here need it.", { n: above.length })}</p>
        <dl><div><dt>{say("How it works")}</dt><dd>{l.how}</dd></div><div><dt>{say("Choose it for")}</dt><dd>{l.pick}</dd></div><div><dt>{say("Skip it if")}</dt><dd>{l.skip}</dd></div></dl>
        <a href={l.url} target="_blank" rel="noopener noreferrer">{say("Read the documentation")}<Away url={l.url} /></a>
      </div>
    </div>
  );
}

const SLOW = 1.6e6 / 8 / 1024; // KB per second on slow mobile internet
/** Real sizes as a race. The bars run at a tenth of the true speed. */
export function Race({ sizes, note }: { sizes: typeof Sizes; note: string }) {
  const say = useSay();
  const groups = [...new Set(sizes.map((s) => s.group))];
  const [g, setG] = useState(groups[0]), [run, setRun] = useState(0);
  const here = sizes.filter((s) => s.group === g), most = Math.max(...here.map((s) => s.kb));
  return (
    <div className="race">
      <div className="race-top"><div role="group" aria-label={say("Kind of library")}>{groups.map((x) => <button key={x} type="button" className="pill" aria-pressed={x === g} onClick={() => { setG(x); setRun(0); }}>{say(x)}</button>)}</div><button type="button" className="button small" onClick={() => setRun(run + 1)}>{say("Race them")}</button></div>
      <ol key={`${g}${run}`} data-run={run > 0}>{here.map((s) => <li key={s.name}><span><b>{s.name}</b> <small>{s.version}</small></span><span className="race-lane"><i style={{ width: `${Math.max(1.5, (s.kb / most) * 100)}%`, "--t": `${(s.kb / SLOW) * 4}s` } as CSSProperties} /></span><span className="race-num">{s.kb ? `${s.kb} KB` : "0 KB"}<small>{s.kb ? `${(s.kb / SLOW).toFixed(2)} s` : say("no wait")}</small></span></li>)}</ol>
      <p className="fine">{say("The time is for downloading on slow mobile internet, 1.6 megabits a second. The phone must then also read and run it.")} {note}</p>
      <p>{say("Lighter is not always better. A heavy tool you really use can beat three light ones you fight with.")}</p>
    </div>
  );
}

type Step = import("@/lib/full-prompt").Step;
/** Where each step stands, in per cent. On a phone the picture is turned. */
const spots: [number, number][] = [[7, 72], [23, 28], [40, 72], [57, 28], [74, 72], [91, 28]];
const Lines = ({ turn, at }: { turn?: boolean; at: number }) => (
  <svg className={turn ? "graph-tall" : "graph-wide"} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{spots.slice(1).map(([x, y], i) => {
    const [px, py] = spots[i], half = (px + x) / 2;
    return <path key={x} data-on={i < at} d={turn ? `M${py} ${px}C${py} ${half} ${y} ${half} ${y} ${x}` : `M${px} ${py}C${half} ${py} ${half} ${y} ${x} ${y}`} />;
  })}</svg>
);
/** The six steps as a graph, one prompt each, and one long prompt made of all six. Nothing leaves the page. */
export function PromptLab({ blanks, steps, given = {} }: { blanks: { id: string; label: string; example: string }[]; steps: Step[]; given?: Record<string, string> }) {
  const say = useSay();
  const [v, setV] = useState<Record<string, string>>({}), [at, setAt] = useState(0), [ticks, setTicks] = useState<number[]>([]);
  const lang = useLangNow(), tail = lang === "en" ? "" : `\n\nReply in simple everyday ${{ hi: "Hindi", ja: "Japanese", de: "German", fr: "French", zh: "Chinese (simplified)" }[lang]}. Keep technical terms and code in English.`;
  const all = at === steps.length, s = steps[Math.min(at, steps.length - 1)], parts = s.prompt.split(/\{(\w+)\}/), word = (id: string) => given[id] ?? (v[id]?.trim() || blanks.find((b) => b.id === id)!.example);
  const text = parts.map((p, i) => (i % 2 ? word(p) : p)).join(""), filled = blanks.filter((b) => v[b.id]?.trim()).length;
  const judge = steps.findIndex((x) => x.id === "critique" || x.id === "attack"), build = steps.findIndex((x) => x.id === "slice");
  const spot = (i: number) => ({ "--x": `${spots[i][0]}%`, "--y": `${spots[i][1]}%` }) as CSSProperties;
  const next = () => { setTicks([...new Set([...ticks, at])]); setAt(at + 1); };
  return (
    <div className="maker6">
      <div className="graph" role="group" aria-label={say("The six steps")}>
        <Lines at={at} /><Lines turn at={at} />
        {steps.map((x, i) => <button key={x.id} type="button" style={spot(i)} data-up={i % 2 === 1} data-done={ticks.includes(i)} aria-pressed={i === at} onClick={() => setAt(i)}><i aria-hidden="true">{ticks.includes(i) ? "✓" : i + 1}</i><span>{x.title}</span></button>)}
      </div>
      {judge > 0 && at === judge && <p className="graph-back">{say("Not good yet?")}{" "}<button type="button" onClick={() => setAt(build)}>{say("Go back to “{step}”", { step: steps[build].title })}</button> {" "}{say("and come round again.")}</p>}
      <button type="button" className="graph-all" aria-pressed={all} onClick={() => setAt(steps.length)}><strong>{say("One full prompt")}</strong><span>{say("All six steps together. Paste it once, and the AI walks you through.")}</span></button>
      <div className="lab">
        <form onSubmit={(e) => e.preventDefault()}><p>{say("Fill these once. Every prompt changes.")}</p>{blanks.map((b) => <label key={b.id}><span>{b.label}</span><input value={v[b.id] ?? ""} placeholder={b.example} onChange={(e) => setV({ ...v, [b.id]: e.target.value })} /></label>)}</form>
        <div className="lab-out" key={at}>
          {all ? <><h3>{say("The full prompt")}</h3><p>{say("It stops after each step and waits for you.")}</p><CopyBox label={filled < blanks.length ? say("The example fills what you left empty") : say("Made from your answers")} text={fullPrompt(steps, blanks, word) + tail} /></> : <>
            <h3>{s.title}</h3><p>{s.why}</p>
            <CopyBox label={filled < blanks.length ? say("Prompt {n}. The example fills what you left empty", { n: at + 1 }) : `Prompt ${at + 1}`} text={text + tail}>{parts.map((p, i) => (i % 2 ? <mark key={i}>{word(p)}</mark> : p))}</CopyBox>
            <p className="lab-check"><b>{say("Before you go on")}</b>{s.check}</p>
            <button type="button" className="button quiet" onClick={next}>{at < steps.length - 1 ? say("Next: {title}", { title: steps[at + 1].title }) : say("Put all six together")}</button>
          </>}
        </div>
      </div>
    </div>
  );
}

/** A dot travels along the path, to show who talks to whom. */
const Relay = ({ path }: { path: string[] }) => <span className="relay" aria-label={path.join(", then ")} role="img">{path.map((p, i) => <span key={i} aria-hidden="true">{p}</span>)}<i aria-hidden="true" /></span>;
export const Joins = ({ cards }: { cards: (Card & { path: string[] })[] }) => (
  <ul className="joins">{cards.map((c) => <li key={c.slug}><button type="button" onClick={() => openRead(c.slug, cards.map((x) => x.slug))}><Relay path={c.path} /><strong>{c.title}</strong><span>{c.hook}</span></button></li>)}</ul>
);

type Role = { title: string; years: string; icon: string; line: string; skills: readonly string[]; proof: string; search: string };
/** Point at a role, or tap it, and it turns over. */
export function RoleCards({ roles }: { roles: readonly Role[] }) {
  const say = useSay();
  const [on, setOn] = useState("");
  return (
    <Row className="role-cards">{roles.map((r) => (
      <li key={r.title} data-on={on === r.title}>
        <button type="button" aria-expanded={on === r.title} onClick={() => setOn(on === r.title ? "" : r.title)}><Icon id={r.icon} /><strong>{r.title}</strong><span>{r.line}</span></button>
        <div className="turn-back"><p className="turn-years">{r.years}</p><ul>{r.skills.map((s) => <li key={s}>{s}</li>)}</ul><p><b>{say("Show this:")}</b> {r.proof}</p><a href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(r.search)}`} target="_blank" rel="noopener noreferrer">{say("See open jobs")}<span className="sr-only">{say(" for {title} (opens in a new tab)", { title: r.title })}</span></a></div>
      </li>
    ))}</Row>
  );
}
export { useCopy };

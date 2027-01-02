"use client";
import { useState, useSyncExternalStore } from "react";
import { needs, themes, type Need, type Theme } from "@/content/themes";
import { countEvent } from "@/lib/count";
import { lookKey, lookOf, onLook, setLook } from "@/lib/look";
import { contrast, own, rolesOf, type Look, type Roles } from "@/lib/tint";

const home = JSON.stringify(own), keyOf = (l: Look) => JSON.stringify({ hue: l.hue, strength: l.strength });
export const useLook = () => useSyncExternalStore(onLook, lookKey, () => home);
const jobs: [role: keyof Roles, name: string, does: string][] = [["page", "Page", "Behind everything"], ["soft", "Soft", "Cards and quiet areas"], ["line", "Line", "Borders and tags"], ["middle", "Middle", "Pictures, never text"], ["main", "Main", "The button and links"], ["deep", "Deep", "A pressed button"], ["ink", "Ink", "All the text"]];

/** A small shop front in the colours of a theme. */
function Front({ t, r }: { t: Theme; r: Roles }) {
  return (
    <svg viewBox="0 0 320 210" aria-hidden="true" className="th-front">
      <rect width="320" height="210" style={{ fill: r.page }} />
      <circle cx="246" cy="74" r="25" style={{ fill: "#fff1b3" }} />
      <path d="M0 148c44-34 92-40 140-12s112 22 180-20v94H0z" style={{ fill: r.line }} /><path d="M0 176c60-34 108-26 156-6s104 12 164-22v62H0z" style={{ fill: r.middle }} /><path d="M0 198c52-20 118-18 172-6s100 4 148-14v32H0z" style={{ fill: r.main }} />
      {[[196, 172], [214, 176], [282, 163], [300, 157]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 20 - i * 2}l7 24h-14z`} style={{ fill: r.deep }} />)}
      <rect width="320" height="29" fill="#fff" /><rect y="28.500" width="320" height="1" style={{ fill: r.line }} /><rect x="16" y="9" width="11" height="11" rx="3.500" style={{ fill: r.main }} />
      <text x="33" y="19" style={{ fill: r.ink }} fontSize="12" fontWeight="700">{t.show[0]}</text>{[250, 276, 302].map((x) => <rect key={x} x={x - 10} y="13" width="18" height="3.500" rx="1.750" style={{ fill: r.line }} />)}
      <text x="16" y="63" style={{ fill: r.ink }} fontSize="17.500" fontWeight="700" letterSpacing="-.4">{t.show[1]}</text>
      <rect x="16" y="76" width={t.show[2].length * 6.8 + 26} height="26" rx="8" style={{ fill: r.main }} /><text x="29" y="93" fill="#fff" fontSize="12" fontWeight="600">{t.show[2]}</text>
    </svg>
  );
}
const Copy = ({ text, label, name }: { text: string; label: string; name: string }) => { const [ok, set] = useState(""); return <button type="button" className="button quiet" aria-live="polite" onClick={async () => { try { await navigator.clipboard.writeText(text); set("Copied"); countEvent(`colours/copy/${name}`); } catch { set("Could not copy"); } setTimeout(() => set(""), 2000); }}>{ok || label}</button>; };

/** All themes. A tap changes the whole site, not only the example. */
export function Themes() {
  const key = useLook(), look = JSON.parse(key) as Look, [need, setNeed] = useState<Need | "">(""), [told, setTold] = useState(false);
  const now = themes.find((t) => keyOf(t) === key), name = now?.name ?? "Your own", r = rolesOf(look), pick = (l: Look, what: string) => { setLook(l); setTold(true); countEvent(`colours/${what}`); };
  const marks: [string, string, string, number][] = [["Text on the page", r.ink, r.page, 4.5], ["White on the button", "#ffffff", r.main, 4.5], ["Main on soft", r.main, r.soft, 4.5]];
  const vars = jobs.map(([k]) => `  --${k}: ${r[k]};`).join("\n"), tail = jobs.map(([k]) => `  --color-${k}: ${r[k]};`).join("\n");
  const prompt = `Use this colour theme, "${name}", in my project. Change only colours, no layout and no words.\n\n${jobs.map(([k, n, d]) => `- ${n} ${r[k]}: ${d.toLowerCase()}`).join("\n")}\n\nRules:\n1. Put them in one place as variables, and use the variables everywhere.\n2. About 60 percent page, 30 percent soft and line, 10 percent main.\n3. Main marks one thing on each screen: the next step.\n4. Never use middle for text. It is too light to read.\n5. Errors stay red and always have a word and an icon.\n6. Measure every pair of text and background. Normal text needs 4.5 to 1. Show me a table with the numbers.`;
  return (
    <>
      <div className="chips" role="group" aria-label="What should it feel like?"><button type="button" aria-pressed={!need} onClick={() => setNeed("")}>All</button>{needs.map((n) => <button key={n} type="button" aria-pressed={need === n} onClick={() => setNeed(need === n ? "" : n)}>{n}</button>)}</div>
      <ul className="th-list">{themes.filter((t) => !need || t.needs.includes(need)).map((t) => { const on = t === now; return (
        <li key={t.id} data-on={on || undefined}><button type="button" aria-pressed={on} onClick={() => pick(t, t.id)}><Front t={t} r={rolesOf(t)} /><span className="th-name"><strong>{t.name}</strong>{on && <em>On now</em>}</span><span>{t.feels}. {t.fits}.</span></button></li>); })}</ul>
      <section className="th-own"><h2>Or begin with your own colour</h2><p>Pick any colour, such as the one in your logo. We keep its hue and make the whole family from it, so that text stays easy to read.</p><label><input type="color" value={r.main} onChange={(e) => pick(lookOf(e.target.value), "own")} /><span>Pick a colour</span></label></section>
      <section className="th-now" aria-labelledby="th-now"><h2 id="th-now">{name}: seven tones, seven jobs</h2>
        {now && <p className="lead"><b>Be careful:</b> {now.careful}</p>}
        <ul className="th-tones">{jobs.map(([k, n, d]) => <li key={k}><i style={{ background: r[k] }} /><strong>{n}</strong><code>{r[k]}</code><span>{d}</span></li>)}</ul>
        <ul className="th-marks">{marks.map(([w, a, b, min]) => { const c = contrast(a, b); return <li key={w}><span style={{ color: a, background: b }}>Aa</span><div><b>{c.toFixed(1)} to 1</b>{w}. {c >= min ? "Easy to read" : `Too weak, it needs ${min}`}</div></li>; })}</ul>
        <p className="th-copy"><Copy name="ai" label="Copy for your AI" text={prompt} /><Copy name="css" label="Copy for CSS" text={`:root {\n${vars}\n}`} /><Copy name="tailwind" label="Copy for Tailwind" text={`@theme {\n${tail}\n}`} /></p>
      </section>
      <div className="th-bar" role="status" hidden={!told || key === home}><span>{name} is on, on every page.</span><button type="button" onClick={() => pick(own, "lavender")}>Undo</button></div>
    </>
  );
}

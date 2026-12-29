import { T } from "@/lib/say";
import { Away } from "@/components/Away";
import { CopyBox } from "@/components/CopyBox";
import type { Read } from "@/content/frontend/types";

/** The text of one card. Used in the side reader and on its own page. */
export function ReadBody({ r, page }: { r: Read; page?: boolean }) {
  const H = page ? "h2" : "h3";
  return (
    <div className="read">
      <p className="read-what">{r.what}</p>
      <ol className="read-points">{r.points.map((p) => <li key={p}>{p}</li>)}</ol>
      {r.words && <dl className="read-words">{r.words.map(([w, m]) => <div key={w}><dt>{w}</dt><dd>{m}</dd></div>)}</dl>}
      {r.copy && <CopyBox label={r.copy.label} text={r.copy.text} />}
      {r.mistake && <p className="read-mistake"><b><T>Common mistake</T></b>{r.mistake}</p>}
      {r.tryIt && <p className="read-try"><b><T>Try it now</T></b>{r.tryIt}</p>}
      {r.links && <><H className="read-from"><T>Go to the source</T></H><ul className="read-links">{r.links.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{t}<Away url={u} /></a></li>)}</ul></>}
    </div>
  );
}

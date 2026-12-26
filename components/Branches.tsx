"use client";
import { useSay } from "@/lib/say";
import { Mini } from "@/components/Mini";
import { Away } from "@/components/Away";
import Link from "@/components/Go";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon as Picture } from "@/components/Icon";
import { Burst } from "@/components/Burst";
import { useDone, toggleDone } from "@/lib/progress";
import { useTurns } from "@/lib/turn";

export type Tile = { slug: string; name: string; line: string; ids: string[] };
export type Area = { id: string; name: string; line: string; tiles: Tile[] };
type Door = { id: string; name: string; line: string; icons: string[] };

const DoorFace = ({ name, line, icons }: Door) => <><span className="door-icons">{icons.map((x) => <Picture key={x} slug={x} />)}</span><strong>{name}</strong><span>{line}</span></>;

/** First an area, then one skill. Never everything at once. */
export function Choose({ areas }: { areas: Area[] }) {
  const say = useSay();
  const done = useDone();
  const [at, setAt] = useState("");
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const read = () => setAt(areas.some((a) => a.id === location.hash.slice(1)) ? location.hash.slice(1) : "");
    const t = setTimeout(read, 0);
    addEventListener("hashchange", read); addEventListener("popstate", read);
    return () => { clearTimeout(t); removeEventListener("hashchange", read); removeEventListener("popstate", read); };
  }, [areas]);
  const go = (id: string) => { location.hash = id; setAt(id); scrollTo({ top: 0 }); setTimeout(() => head.current?.focus({ preventScroll: true }), 0); };
  const area = areas.find((a) => a.id === at), then = area?.tiles.find((t) => t.ids.some((id) => !done.includes(id)));
  const leave = () => { history.pushState(null, "", location.pathname); setAt(""); };
  useTurns("screen", area ? { next: then && { label: then.name, href: `/tech/${then.slug}/` }, back: { label: "all areas", go: leave } } : { next: { label: areas[0].name, go: () => go(areas[0].id) } }, `${at} ${then?.slug}`);
  return (
    <div className="choose wrap">
      <h1 ref={head} tabIndex={-1}>{area ? say("Pick one skill") : say("What do you want to work on?")}</h1>
      {area ? <p className="lead">{area.name}. <Mini icon="edit" only onClick={leave}>{say("Choose another area")}</Mini></p> : <p className="lead">{say("Choose an area. Then you pick one skill, and we show one step at a time.")}</p>}
      <ul className="doors-5" hidden={!!area}>
        {areas.map((a, i) => <li key={a.id} style={{ "--i": i } as CSSProperties}><button type="button" onClick={() => go(a.id)}><DoorFace id={a.id} name={a.name} line={a.line} icons={a.tiles.slice(0, 4).map((t) => t.slug)} /></button></li>)}
      </ul>
      {areas.map((a) => (
        <ul key={a.id} className="bt" hidden={a.id !== at}>
          {a.tiles.map((t, i) => {
            const count = t.ids.filter((id) => done.includes(id)).length;
            return (
              <li key={t.slug} style={{ "--i": i } as CSSProperties}>
                <Link href={`/tech/${t.slug}/`}>
                  <Picture slug={t.slug} />
                  <span><strong>{t.name}</strong><span>{t.line}</span>{count > 0 && <span className="branch-count">{say("{n} of {all} done", { n: count, all: t.ids.length })}</span>}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}

export type RouteStep = { id: string; kind: string; title: string; by: string; url: string; line: string; note?: string };

/** Five sources in order. The person ticks each one when it is done. */
export function Route({ steps }: { steps: RouteStep[] }) {
  const say = useSay();
  const done = useDone();
  const [just, setJust] = useState("");
  const next = steps.find((s) => !done.includes(s.id));
  return (
    <>
      <ol className="route">
        {steps.map((s, i) => {
          const is = done.includes(s.id);
          return (
            <li key={s.id} className={is ? "is-done" : s === next ? "is-next" : ""}>
              <button type="button" className="route-tick" aria-pressed={is} aria-label={`Done with ${s.title}`} onClick={() => { toggleDone(s.id); setJust(is ? "" : s.id); }}>
                {is ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11" /></svg> : i + 1}
              </button>
              <div className="route-card">
                {just === s.id && is && <Burst />}
                <p className="route-kind">{s.kind}</p>
                <h2><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}<Away url={s.url} /></a></h2>
                <p>{s.line}</p>
                {s.note && <p className="route-note">{s.note}</p>}
                <p className="route-by">{s.by}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="route-status" role="status">{next ? say("Tap a number when you finish a step. It stays saved in this browser.") : say("All five done. Pick one below to mix it with.")}</p>
    </>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { PlayButton } from "@/components/PlayButton";
import { site } from "@/lib/site";
import { useWatch } from "@/lib/use-watch";

/** A short film of one effect. Only the still loads with the page. The film loads when somebody wants to see it. */
export function EffectFilm({ id, name, big = false, now = false }: { id: string; name: string; big?: boolean; /** The still is the first thing on the page. */ now?: boolean }) {
  const box = useRef<HTMLSpanElement>(null), film = useRef<HTMLVideoElement>(null), [on, setOn, seen] = useWatch(box, big), [runs, setRuns] = useState(false), at = `${site.basePath}/films/${id}`, show = on || (big && runs);
  useEffect(() => { const v = film.current; if (!v) return; if (on && seen) v.play().catch(() => {}); else v.pause(); }, [on, seen]);
  return (
    <span className={big ? "fx-box" : undefined}>
      <span className={big ? "fx fx-big" : "fx"} ref={box}>
        <img src={`${at}.webp`} width={960} height={600} alt={`Film still: ${name}`} loading={now ? "eager" : "lazy"} decoding="async" />
        {show && <video ref={film} data-runs={runs || undefined} width={960} height={600} muted loop playsInline autoPlay aria-hidden="true" onPlaying={() => setRuns(true)} onEmptied={() => setRuns(false)}><source src={`${at}.webm`} type="video/webm" /><source src={`${at}.mp4`} type="video/mp4" /></video>}
      </span>
      {big && <PlayButton on={on} set={setOn} />}
    </span>
  );
}

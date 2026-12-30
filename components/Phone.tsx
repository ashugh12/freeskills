"use client";
import "@/app/styles/magic.css";
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { PhoneFlat } from "@/components/PhoneFlat";
import type { Dialler } from "@/lib/dial-number";
import { phoneSound } from "@/lib/phone-sound";
import { dry, setSound, wake } from "@/lib/sound";

const KEY = "freeskills-sound";
/** The 3D telephone. It loads after the page. A browser without 3D gets the flat one. */
export function Phone({ word, onHole, ref }: { word: string; onHole: (n: number) => void; ref: Ref<Dialler> }) {
  const canvas = useRef<HTMLCanvasElement>(null), live = useRef<ReturnType<typeof import("@/lib/phone3d").createPhone>>(undefined), flat = useRef<Dialler>(null), hole = useRef(onHole), now = useRef(word);
  const [plain, setPlain] = useState(false), [sound, setOn] = useState(true);
  useEffect(() => { hole.current = onHole; now.current = word; live.current?.word(word); }, [onHole, word]);
  useEffect(() => {
    let gone = false;
    const quiet = setTimeout(() => { try { if (localStorage.getItem(KEY) === "off") { setOn(false); setSound(false); } } catch { /* no storage */ } }, 0);
    // The 3D part is large, so it loads when the telephone comes near the screen.
    let load = () => {};
    const near = new Promise<void>((ok) => { load = ok; }), eye = new IntersectionObserver((list) => { if (list.some((e) => e.isIntersecting)) load(); }, { rootMargin: "300px" }); eye.observe(canvas.current!);
    near.then(() => { eye.disconnect(); return import("@/lib/phone3d"); }).then(({ createPhone }) => {
      if (gone || !canvas.current) return;
      live.current = createPhone(canvas.current, (s, long, n) => { const c = dry(); if (c) phoneSound(c, s, long, n); }, (n) => hole.current(n)); live.current.word(now.current);
    }).catch(() => { if (!gone) setPlain(true); });
    return () => { gone = true; clearTimeout(quiet); eye.disconnect(); live.current?.dispose(); live.current = undefined; };
  }, []);
  useImperativeHandle(ref, () => ({ dial: async (what) => { wake(); await (live.current ?? flat.current)?.dial(what); } }), []);
  const toggle = () => { setSound(!sound); setOn(!sound); if (!sound) setTimeout(() => { const c = dry(); if (c) phoneSound(c, "ring", 0.3); }, 80); try { localStorage.setItem(KEY, sound ? "off" : "on"); } catch { /* no storage */ } };
  return (
    <div className="phone-stage">
      {plain ? <PhoneFlat word={word} onHole={onHole} ref={flat} /> : <canvas ref={canvas} className="phone3d" aria-hidden="true" />}
      {!plain && <button type="button" className="phone-sound" onClick={toggle} aria-pressed={sound} aria-label="Sound"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9v6h4l5 4.5v-15L8 9z" /><path className="wave" d={sound ? "M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" : "M16.5 9.5l5 5M21.5 9.5l-5 5"} /></svg></button>}
    </div>
  );
}

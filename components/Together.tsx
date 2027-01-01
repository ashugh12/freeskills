"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Burst } from "@/components/Burst";
import { Qube } from "@/components/Qube";
import { realSite, countEvent } from "@/lib/count";
import { useDone } from "@/lib/progress";
import { useSay } from "@/lib/say";
import { together, type Together as Now } from "@/lib/together";

/** One quiet line with what everybody did here. It shows nothing if the numbers are small or cannot be read. */
export function TogetherLine() {
  const say = useSay(), [now, setNow] = useState<Now>({}), path = usePathname(), here = /^\/(?:(?:hi|ja|de|fr|zh)\/)?(?:learn\/)?$/.test(path);
  useEffect(() => { if (!here || !realSite()) return; const t = setTimeout(() => void together().then(setNow), 2500); return () => clearTimeout(t); }, [here]);
  const parts = [now.visits && say("{n} visits", { n: now.visits }), now.sets && say("{n} sets of five words learned", { n: now.sets }), now.courses && say("{n} courses finished", { n: now.courses })].filter(Boolean);
  return here && parts.length ? <p className="together">{say("Together so far:")} {parts.join(", ")}.</p> : null;
}

const KEY = "freeskills-courses";
const before = (): string[] => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };
/** When the last step of a course is done: a short moment to enjoy, and one more in the shared number. Each course counts once. */
export function CourseDone({ name, ids }: { name: string; ids: string[] }) {
  const say = useSay(), done = useDone(), path = usePathname(), full = ids.length > 1 && ids.every((x) => done.includes(x)), [won, setWon] = useState(0), [now, setNow] = useState<Now>({}), close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!full) return;
    const id = path.replace(/^\/(hi|ja|de|fr|zh)(?=\/)/, "").replace(/^\/|\/$/g, ""), had = before(); if (had.includes(id)) return;
    const t = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify([...had, id])); } catch { /* storage is blocked */ }
      countEvent("course/finished"); countEvent(`finished/${id}`); setWon(had.length + 1);
      if (realSite()) void together().then(setNow);
    }, 700);
    return () => clearTimeout(t);
  }, [full, path]);
  useEffect(() => { if (!won) return; const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setWon(0); }; addEventListener("keydown", esc); return () => removeEventListener("keydown", esc); }, [won]);
  if (!won) return null;
  return (
    <div className="won" role="status">
      <Burst /><Qube size={54} mood="happy" />
      <div><strong>{say("You finished {name}", { name })}</strong><span>{now.courses ? say("{n} courses finished here so far. Yours is one of them.", { n: now.courses }) : say(won === 1 ? "Your first course. Well done." : "That is {n} courses. Well done.", { n: won })}</span></div>
      <button type="button" ref={close} aria-label={say("Close")} onClick={() => setWon(0)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
    </div>
  );
}

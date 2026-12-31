"use client";
import { useEffect, useState, type RefObject } from "react";

export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Says when a picture should move. Large ones start by themselves on screen. Small ones wait until somebody points at their card, or, on a phone, until they are in the middle of the screen. Nobody who asked for less motion sees one move without pressing play. */
export function useWatch(ref: RefObject<HTMLElement | null>, big: boolean): [on: boolean, setOn: (on: boolean) => void, seen: boolean] {
  const [on, setOn] = useState(false), [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current!, off: (() => void)[] = [];
    let first = true;
    const eye = new IntersectionObserver((l) => { const now = l.at(-1)!.isIntersecting; setSeen(now); if (now && first && big && !calm()) setOn(true); if (now) first = false; }); eye.observe(el); off.push(() => eye.disconnect());
    if (!big && !calm()) {
      const card = el.closest<HTMLElement>("[data-card]") ?? el, start = () => setOn(true), stop = () => setOn(false);
      if (matchMedia("(hover: hover)").matches) { card.addEventListener("pointerenter", start); card.addEventListener("pointerleave", stop); off.push(() => { card.removeEventListener("pointerenter", start); card.removeEventListener("pointerleave", stop); }); }
      else { const mid = new IntersectionObserver((l) => setOn(l.at(-1)!.isIntersecting), { rootMargin: "-38% 0px -38% 0px" }); mid.observe(el); off.push(() => mid.disconnect()); }
      card.addEventListener("focusin", start); card.addEventListener("focusout", stop); off.push(() => { card.removeEventListener("focusin", start); card.removeEventListener("focusout", stop); });
    }
    return () => off.forEach((f) => f());
  }, [ref, big]);
  return [on, setOn, seen];
}

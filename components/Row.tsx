"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** One line of small cards that moves sideways. The two buttons show only when there is more to see. */
export function Row({ className, children }: { className: string; children: ReactNode }) {
  const box = useRef<HTMLUListElement>(null), [ends, setEnds] = useState({ left: true, right: true });
  useEffect(() => {
    const el = box.current!, look = () => { const left = el.scrollLeft < 8, right = el.scrollLeft + el.clientWidth > el.scrollWidth - 8; setEnds((e) => (e.left === left && e.right === right ? e : { left, right })); };
    const seen = new ResizeObserver(look); seen.observe(el); el.addEventListener("scroll", look, { passive: true });
    return () => { seen.disconnect(); el.removeEventListener("scroll", look); };
  }, [children]);
  const go = (d: number) => box.current!.scrollBy({ left: d * box.current!.clientWidth * 0.8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return (
    <div className="row" data-more={!(ends.left && ends.right)}>
      <ul ref={box} className={className} tabIndex={ends.left && ends.right ? undefined : 0}>{children}</ul>
      {!(ends.left && ends.right) && <div className="row-go">{([[-1, ends.left, "M14 6l-6 6 6 6"], [1, ends.right, "M10 6l6 6-6 6"]] as const).map(([d, off, path]) => <button key={d} type="button" disabled={off} tabIndex={-1} aria-hidden="true" onClick={() => go(d)}><svg viewBox="0 0 24 24"><path d={path} /></svg></button>)}</div>}
    </div>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { flat } from "@/lib/job-filter";
import { useFind } from "@/lib/use-find";

/** Group links and a search over cards that are already on the page. A long group shows its first cards, until somebody wants all of them. */
export function Finder({ groups, count, tries, children }: { groups: [id: string, name: string][]; count: number; tries: string[]; children: React.ReactNode }) {
  const { find, setFind, open, showAll } = useFind(), [left, setLeft] = useState(count), box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const q = flat(find.trim()).split(" ").filter(Boolean); let n = 0;
    for (const s of box.current!.querySelectorAll("section")) { let here = 0; for (const li of s.querySelectorAll<HTMLElement>("li[data-find]")) { const yes = q.every((w) => li.dataset.find!.includes(w)); li.hidden = !yes; if (yes) here++; } s.hidden = !here; s.toggleAttribute("data-all", !!q.length || open.includes(s.id)); n += here; }
    const t = setTimeout(() => setLeft(n), 0); return () => clearTimeout(t);
  }, [find, open]);
  const press = (e: React.MouseEvent) => {
    const b = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-more]") : null; if (!b) return;
    const s = b.closest("section")!, first = [...s.querySelectorAll<HTMLElement>("li")].find((li) => !li.offsetParent); showAll(s.id); requestAnimationFrame(() => first?.querySelector("a")?.focus({ preventScroll: true }));
  };
  return (
    <div className="pl-fx" ref={box} onClick={press}>
      <div className="pl-tools"><nav aria-label="Groups">{groups.map(([id, name]) => <a key={id} href={`#${id}`} onClick={() => setFind("")}>{name}</a>)}</nav>
        <label><span className="sr-only">Find something</span><input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder={`Find one of ${count}`} autoComplete="off" /></label></div>
      <p className="sr-only" role="status">{find.trim() ? `${left} found` : ""}</p>
      {!left && <p>Nothing matches. Try {tries.map((x, i) => <span key={x}>{i > 0 && " or "}<button type="button" className="fx-act" onClick={() => setFind(x)}>{x}</button></span>)}.</p>}
      {children}
    </div>
  );
}

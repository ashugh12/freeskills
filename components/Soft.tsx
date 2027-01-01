"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useAgain } from "@/lib/again";

const skip = "button, select, input, textarea, code, pre, nav, h1, script, style, svg, header, footer, .words, .recap, .sr-only, [aria-hidden=true]";
/** The skill a page belongs to, as it is called in the saved words. */
export const skillOf = (path: string) => { const p = path.replace(/^\/(hi|ja|de|fr|zh)(?=\/)/, ""), t = /^\/(?:tech|picks)\/([\w-]+)/.exec(p)?.[1]; if (t) return t; const h = /^\/fields\/humanities(?:\/([\w-]+))?/.exec(p); return h ? (h[1] ? `hu-${h[1]}` : "humanities") : ""; };

/** Gives the words that somebody did not know a soft colour in the texts of that skill. It says nothing about it, and the page itself is not changed: the browser only paints. */
export function Soft() {
  const again = useAgain(), slug = skillOf(usePathname());
  useEffect(() => {
    if (!slug || typeof CSS === "undefined" || !("highlights" in CSS)) return;
    const mine = again.filter((x) => x.startsWith(`word/${slug}/`)).map((x) => x.slice(6 + slug.length)).sort((a, b) => b.length - a.length);
    if (!mine.length) { CSS.highlights.delete("soft"); return; }
    const find = new RegExp(`(?<![\\p{L}\\p{N}])(${mine.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?:s|es)?(?![\\p{L}\\p{N}])`, "giu");
    const paint = () => {
      const all = new Highlight(), seen = new WeakMap<Element, Set<string>>(); let n = 0;
      for (const root of document.querySelectorAll("main, dialog, [role=dialog]")) {
        const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        for (let t = walk.nextNode(); t && n < 200; t = walk.nextNode()) {
          const box = t.parentElement; if (!box || !t.nodeValue || t.nodeValue.length < 3 || box.closest(skip)) continue;
          const block = box.closest("p, li, dd, dt, h2, h3, h4, summary") ?? box, had = seen.get(block) ?? new Set<string>(); seen.set(block, had);
          for (const m of t.nodeValue.matchAll(find)) { const w = m[1].toLowerCase(); if (had.has(w)) continue; had.add(w); const r = document.createRange(); r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length); all.add(r); n++; }
        }
      }
      CSS.highlights.set("soft", all);
    };
    let t = setTimeout(paint, 60);
    const eye = new MutationObserver(() => { clearTimeout(t); t = setTimeout(paint, 250); }); eye.observe(document.body, { childList: true, subtree: true });
    return () => { eye.disconnect(); clearTimeout(t); CSS.highlights.delete("soft"); };
  }, [again, slug]);
  return null;
}

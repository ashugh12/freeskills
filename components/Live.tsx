"use client";
import { useEffect, useRef } from "react";
import { PlayButton } from "@/components/PlayButton";
import { kitCss } from "@/lib/ux";
import { useWatch } from "@/lib/use-watch";

let kit: CSSStyleSheet | undefined;
/** A real, small piece of a page. It has its own styles, away from ours, and is built only when it comes near the screen. */
export function Live({ html, css = "", js, name, big = false, moves = false, shrink = false }: { html: string; css?: string; js?: string; name: string; big?: boolean; moves?: boolean; /** A picture that gets smaller on a narrow screen. */ shrink?: boolean }) {
  const box = useRef<HTMLSpanElement>(null), [on, setOn] = useWatch(box, big && moves);
  useEffect(() => {
    const el = box.current!.querySelector<HTMLElement>(".live-in")!; let undo: unknown;
    const build = () => {
      if (!kit) { kit = new CSSStyleSheet(); kit.replaceSync(kitCss); }
      const own = new CSSStyleSheet(); own.replaceSync(`:host{display:grid;grid-template-columns:minmax(0,max-content);justify-content:center;align-content:center}${css}@media (prefers-reduced-motion:reduce){.ux:not(.on) *{animation:none!important;transition:none!important}}`);
      const root = el.shadowRoot ?? el.attachShadow({ mode: "open" }), ux = document.createElement("div"); root.adoptedStyleSheets = [kit, own]; ux.className = "ux"; if (!big || shrink) ux.style.cssText = "width:max-content;max-width:340px"; ux.innerHTML = html; root.replaceChildren(ux);
      if (js) undo = new Function("root", js)(ux); el.dataset.ready = "";
      const fit = () => { if (big) { if (shrink) { el.style.zoom = "1"; el.style.zoom = String(Math.min(1.15, el.clientWidth / ux.scrollWidth)); } return; } el.style.zoom = "1"; const w = ux.scrollWidth, h = ux.scrollHeight, p = el.parentElement!; el.style.zoom = String(Math.min(0.9, (p.clientWidth - 24) / w, (p.clientHeight - 22) / h)); }; fit();
    };
    const eye = new IntersectionObserver((l) => { if (l.some((x) => x.isIntersecting)) { eye.disconnect(); build(); } }, { rootMargin: "500px" }); eye.observe(el);
    return () => { eye.disconnect(); if (typeof undo === "function") undo(); };
  }, [html, css, js, big, shrink]);
  useEffect(() => { box.current?.querySelector(".live-in")?.shadowRoot?.querySelector(".ux")?.classList.toggle("on", moves && on); });
  return (
    <span className={big ? "fx-box" : undefined}>
      <span className={big ? "live live-big" : "live"} ref={box} role={big && !moves ? undefined : "img"} aria-label={big && !moves ? undefined : `${moves ? "Moving example" : "Example"}: ${name}`} inert={!big}><span className="live-in" /></span>
      {big && moves && <PlayButton on={on} set={setOn} />}
    </span>
  );
}

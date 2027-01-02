"use client";
import { readId } from "@/lib/read-id";
import { useLangNow, useSay } from "@/lib/say";
import { Mini } from "@/components/Mini";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "@/components/Go";
import { ReadBody } from "@/components/ReadBody";
import { homeOf } from "@/lib/home-of";
import type { Deep } from "@/content/deep/types";
import type { Read } from "@/content/frontend/types";
import { toggleDone, useDone } from "@/lib/progress";

export { readId };
type Ask = { slug: string; list: string[] };
/** Any card can open the reader. The texts load the first time one is opened. */
export const openRead = (slug: string, list: string[]) => dispatchEvent(new CustomEvent<Ask>("open-read", { detail: { slug, list } }));

const from = (m: { deep: Deep }) => ({ reads: m.deep.packs.flatMap((p) => p.reads) });
/** Each skill's texts are a file of their own, fetched when the first card is opened. */
const texts: Record<string, () => Promise<{ reads: Read[] }>> = {
  frontend: () => import("@/lib/reads/frontend"),
  backend: () => import("@/lib/reads/backend"),
  "data-engineer": () => import("@/content/deep/data-engineer").then(from),
  "full-stack": () => import("@/content/deep/full-stack").then(from),
  "agentic-engineer": () => import("@/content/deep/agentic-engineer").then(from),
  "harness-engineer": () => import("@/content/deep/harness-engineer").then(from),
  "eval-engineer": () => import("@/content/deep/eval-engineer").then(from),
  "rl-engineer": () => import("@/content/deep/rl-engineer").then(from),
  "ai-inference": () => import("@/content/deep/ai-inference").then(from),
  "ai-infra": () => import("@/content/deep/ai-infra").then(from),
  "cloud": () => import("@/content/deep/cloud").then(from),
  "security": () => import("@/content/deep/security").then(from),
  "quant": () => import("@/content/deep/quant").then(from),
  "embedded": () => import("@/content/deep/embedded").then(from),
  "ai-system-design": () => import("@/content/picks/ai-system-design").then((m) => ({ reads: m.aiSystemDesign.stages.flatMap((s) => s.reads) })),
  robotics: () => import("@/content/robotics").then((m) => ({ reads: m.roboticsReads })),
  "forward-deployed-engineer": () => import("@/content/picks/forward-deployed").then((m) => ({ reads: m.forwardDeployed.stages.flatMap((s) => s.reads) })),
  accessibility: () => import("@/content/picks/accessibility").then((m) => ({ reads: m.accessibility.stages.flatMap((s) => s.reads) })),
  humanities: () => import("@/content/people/humanities"),
};

export function Reader({ skill }: { skill: string }) {
  const say = useSay(), lang = useLangNow();
  const done = useDone();
  const box = useRef<HTMLDialogElement>(null), body = useRef<HTMLDivElement>(null);
  const [all, setAll] = useState<Read[] | null>(null), [ask, setAsk] = useState<Ask | null>(null);
  useEffect(() => {
    const open = (e: Event) => {
      setAsk((e as CustomEvent<Ask>).detail);
      if (!box.current!.open) box.current!.showModal();
      texts[skill]().then((m) => setAll(m.reads)).catch(() => {});
    };
    addEventListener("open-read", open);
    return () => removeEventListener("open-read", open);
  }, [skill]);
  useEffect(() => { body.current?.scrollTo(0, 0); }, [ask]);
  const close = useCallback(() => box.current?.close(), []);
  const r = ask && all?.find((x) => x.slug === ask.slug), at = ask ? ask.list.indexOf(ask.slug) : -1, next = ask?.list[at + 1], back = ask?.list[at - 1];
  const got = () => { if (!ask) return; if (!done.includes(readId(ask.slug))) toggleDone(readId(ask.slug)); if (next) setAsk({ ...ask, slug: next }); else close(); };
  return (
    <dialog className="reader" ref={box} aria-labelledby="reader-title" onClick={(e) => { if (e.target === e.currentTarget) close(); }} onClose={() => setAsk(null)}>
      <div className="reader-in">
        <header><span>{ask && ask.list.length > 1 ? say("{n} of {all}", { n: at + 1, all: ask.list.length }) : ""}</span>{ask && <Link href={`${homeOf(skill)}${ask.slug}/`}>{say("Open as a page")}</Link>}<button type="button" onClick={close} aria-label={say("Close")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button></header>
        <div className="reader-body" ref={body}>
          {r ? <article key={r.slug}><h2 id="reader-title">{r.title}</h2><p className="read-hook">{r.hook}</p>{lang !== "en" && <p className="read-soon">{say("The full text of this card is still in English.")}</p>}<ReadBody r={r} /></article> : <p id="reader-title" className="muted">{say("Opening…")}</p>}
        </div>
        <footer>{back && <Mini icon="back" onClick={() => setAsk({ ...ask!, slug: back })}>{say("Back")}</Mini>}<button type="button" className="button" onClick={got}>{next ? say("Got it, next") : say("Got it")}</button></footer>
      </div>
    </dialog>
  );
}

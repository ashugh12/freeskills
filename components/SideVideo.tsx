"use client";
import { useShell } from "@/components/Shell";
import { useEffect, useRef, useState } from "react";
import { readNote, saveNote } from "@/lib/notes";
import { player } from "@/lib/video";

type Show = { link: string; src: string; title: string; note: string };
/** Every YouTube link on the site plays here, beside the page. Without JavaScript, or with Ctrl, it is a normal link. */
export function SideVideo() {
  const { say } = useShell();
  const box = useRef<HTMLDialogElement>(null), [show, setShow] = useState<Show | null>(null);
  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.closest(".sidevid")) return;
      const src = player(a.href); if (!src) return;
      e.preventDefault();
      const name = a.cloneNode(true) as HTMLElement; name.querySelectorAll(".sr-only").forEach((x) => x.remove());
      setShow({ link: a.href, src, title: name.textContent?.trim() || "Video", note: readNote(`video/${a.href}`) });
      box.current!.showModal();
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  const close = () => box.current?.close();
  return (
    <dialog className="reader sidevid" ref={box} aria-labelledby="sidevid-title" onClick={(e) => { if (e.target === e.currentTarget) close(); }} onClose={() => setShow(null)}>
      {show && <div className="reader-in">
        <header><span /><a href={show.link} target="_blank" rel="noopener noreferrer">{say("Open on YouTube")}<span className="sr-only"> {" "}{say("(opens in a new tab)")}</span></a><button type="button" onClick={close} aria-label={say("Close")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button></header>
        <div className="reader-body">
          <iframe key={show.src} src={show.src} title={show.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          <h2 id="sidevid-title">{show.title}</h2>
          <label><span>{say("What do you want to remember?")}</span><textarea rows={5} defaultValue={show.note} placeholder={say("One idea, in your own words")} onChange={(e) => saveNote(`video/${show.link}`, e.target.value)} /></label>
          <p className="fine">{say("Your note stays in this browser. The video comes from YouTube.")}</p>
        </div>
      </div>}
    </dialog>
  );
}

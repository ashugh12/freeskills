"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { countEvent } from "@/lib/count";
import { site } from "@/lib/site";

const kinds: [id: string, label: string][] = [["link", "A link does not work"], ["wrong", "Something is not true"], ["unclear", "I do not understand it"], ["missing", "I cannot find what I need"]];
/** One tap, no account. The counter only gets the kind of problem and the page. */
export function Report({ say }: { say: (s: string) => string }) {
  const box = useRef<HTMLDialogElement>(null), path = usePathname(), [sent, setSent] = useState(false);
  // The menu at the top opens the same box.
  useEffect(() => { const open = () => { setSent(false); box.current?.showModal(); }; addEventListener("report-problem", open); return () => removeEventListener("report-problem", open); }, []);
  return (
    <>
      <button type="button" onClick={() => { setSent(false); box.current?.showModal(); }}>{say("Report a problem")}</button>
      <dialog className="report" ref={box} aria-labelledby="report" onClick={(e) => { if (e.target === box.current) box.current.close(); }}>
        <div>
          <p id="report" className="report-ask" role="status">{sent ? say("Thank you. It is noted for this page.") : say("What is wrong on this page?")}</p>
          {!sent && <div className="report-kinds">{kinds.map(([id, label]) => <button key={id} type="button" onClick={() => { countEvent(`report/${id}${path}`); setSent(true); }}>{say(label)}</button>)}</div>}
          <p className="report-end"><a href={`${site.repo}/issues/new?title=${encodeURIComponent(`Problem on ${path}`)}`} target="_blank" rel="noopener noreferrer">{say("Tell us more on GitHub")}</a><button type="button" onClick={() => box.current?.close()}>{say("Close")}</button></p>
        </div>
      </dialog>
    </>
  );
}

"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useShell } from "@/components/Shell";
import { bare } from "@/lib/lang";
import { note, useCanBack, useCanForward } from "@/lib/turn";

/** Back and forward along the screens this person has visited. An arrow with nowhere to go is not shown. */
export function TurnButtons() {
  const { say } = useShell(), path = usePathname(), canBack = useCanBack(), canForward = useCanForward();
  useEffect(() => note(), [path]);
  if (bare(path) === "/") return null;
  return (
    <nav className="turn" aria-label={say("Back and forward")} hidden={!canBack && !canForward}>
      <button type="button" data-side="back" disabled={!canBack} onClick={() => history.back()} aria-label={say("Back")}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg><span aria-hidden="true">{say("Back")}</span>
      </button>
      <button type="button" data-side="next" disabled={!canForward} onClick={() => history.forward()} aria-label={say("Forward")}>
        <span aria-hidden="true">{say("Forward")}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
    </nav>
  );
}

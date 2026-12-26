"use client";
import { usePathname, useRouter } from "next/navigation";
import { useShell } from "@/components/Shell";
import { bare, follow } from "@/lib/lang";
import { useCanBack, useCanForward, useSaid, useTurns, type Turn } from "@/lib/turn";

/** The walk through the main pages, for pages that do not name their own next one. */
const walk: [href: string, label: string][] = [["/", "Home"], ["/learn/", "Learn"], ["/tech/", "Skills"], ["/roles/open-source/", "Open source"], ["/repos/", "Repos, explained"], ["/foundations/", "Foundations"], ["/project/", "The project"], ["/earn/", "Earn"], ["/platforms/", "Platforms"], ["/jobs/", "All jobs"], ["/about/", "About"]];
const above = (path: string): Turn => {
  const p = path.split("/").filter(Boolean), up = p.length > 2 || (p.length === 2 && ["tech", "repos", "explore", "jobs"].includes(p[0])) ? `/${p.slice(0, -1).join("/")}/` : p.length === 2 && p[0] === "learn" ? "/foundations/" : p.length > 1 || !walk.some(([h]) => h === path) ? "/learn/" : "/";
  return { href: up, label: walk.find(([h]) => h === up)?.[1] ?? "Up" };
};

/** A page names its neighbours. Shows nothing itself. */
export function TurnTo({ next }: { next: { href: string; label: string } }) {
  useTurns("page", { next }, next.href);
  return null;
}

/** Back on the left edge, Next on the right edge, on every page but the first one. */
export function TurnButtons() {
  const { lang, say } = useShell(), path = bare(usePathname()), router = useRouter(), said = useSaid(), canBack = useCanBack(), canForward = useCanForward();
  if (path === "/") return null;
  const at = walk.findIndex(([h]) => h === path), then = walk[at + 1];
  const up = above(path), screen = said.screen;
  const natural = screen?.next ?? said.page?.next ?? (screen ? undefined : at > 0 && then ? { href: then[0], label: then[1] } : undefined);
  const go = (t: Turn) => { if (t.go) t.go(); else if (t.href) router.push(follow(lang, t.href)); };
  const back = () => (canBack ? history.back() : go(screen?.back ?? up));
  // After going back, Next returns to where the person was.
  const next = canForward ? { label: "Forward", go: () => history.forward() } : natural;
  return (
    <nav className="turn" aria-label="Back and next">
      <button type="button" data-side="back" onClick={back} aria-label={canBack ? "Back" : `Back to ${(screen?.back ?? up).label}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg><span aria-hidden="true">{say("Back")}</span>
      </button>
      <button type="button" data-side="next" disabled={!next} onClick={() => next && go(next)} aria-label={next ? (canForward ? "Forward" : `Next: ${next.label}`) : "Next, choose something first"}>
        <span aria-hidden="true">{next ? (canForward ? say("Forward") : <>{say("Next")}<small>{say(next.label)}</small></>) : say("Choose one first")}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
    </nav>
  );
}

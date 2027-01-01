"use client";
import { useEffect, useRef, useState } from "react";
import { useCopy } from "@/components/CopyBox";
import { countEvent } from "@/lib/count";
import { askFor, goals, repoOf, type Goal } from "@/lib/repo-link";

type Facts = { description: string | null; language: string | null; stargazers_count: number; pushed_at: string; archived: boolean; license: { spdx_id: string } | null };
const days = (iso: string) => Math.max(0, Math.floor((Date.now() - Date.parse(iso)) / 864e5));
const ago = (n: number) => (n < 2 ? "in the last day" : n < 60 ? `${n} days ago` : n < 730 ? `${Math.round(n / 30)} months ago` : `${Math.floor(n / 365)} years ago`);

/** A link goes in, a message for the AI comes out. GitHub adds four facts that take a minute to find by hand. */
export function RepoAsk() {
  const [text, setText] = useState(""), [goal, setGoal] = useState<Goal>("understand"), [facts, setFacts] = useState<Record<string, Facts | "none" | "busy">>({}), { copy, word } = useCopy(), asked = useRef(new Set<string>());
  const repo = repoOf(text), wrong = text.trim().length > 6 && !repo, now = repo ? facts[repo] : undefined, known = typeof now === "object" ? now : undefined;
  useEffect(() => {
    if (!repo || asked.current.has(repo)) return;
    const keep = (v: Facts | "none" | "busy") => setFacts((f) => ({ ...f, [repo]: v }));
    const t = setTimeout(() => { asked.current.add(repo); fetch(`https://api.github.com/repos/${repo}`, { headers: { Accept: "application/vnd.github+json" } }).then(async (r) => keep(r.ok ? ((await r.json()) as Facts) : r.status === 404 ? "none" : "busy")).catch(() => keep("busy")); }, 500);
    return () => clearTimeout(t);
  }, [repo]);
  const licence = known?.license?.spdx_id;
  return (
    <div className="ra">
      <label htmlFor="ra-link">Paste the link of a GitHub repo</label>
      <input id="ra-link" type="text" inputMode="url" autoComplete="off" autoCapitalize="none" spellCheck={false} value={text} placeholder="https://github.com/owner/name" aria-describedby="ra-say" onChange={(e) => setText(e.target.value)} />
      <p id="ra-say" className="ra-say" role="status">{wrong ? "That is not a repo link. It looks like github.com/owner/name." : now === "none" ? "GitHub does not show this repo. It may be private, or the name has a mistake." : now === "busy" ? "GitHub does not answer right now. The message below still works." : ""}</p>
      {!text && <p className="ra-try">Or try {["pallets/itsdangerous", "karpathy/micrograd"].map((r) => <button key={r} type="button" className="pill" onClick={() => setText(`https://github.com/${r}`)}>{r}</button>)}</p>}
      {repo && <fieldset><legend>What do you want?</legend><div className="ra-goals">{(Object.keys(goals) as Goal[]).map((g) => <button key={g} type="button" className="pill" aria-pressed={goal === g} onClick={() => setGoal(g)}>{goals[g][0]}</button>)}</div></fieldset>}
      {known && <div className="ra-facts"><p>{known.description ?? "It has no description."}</p><dl>
        <div><dt>Written in</dt><dd>{known.language ?? "Not code"}</dd></div>
        <div><dt>Last change</dt><dd>{ago(days(known.pushed_at))}</dd></div>
        <div data-warn={!licence || undefined}><dt>Licence</dt><dd>{!licence ? "None. You may read it, not reuse it" : licence === "NOASSERTION" ? "Its own. Read it" : licence}</dd></div>
        <div data-warn={known.archived || undefined}><dt>State</dt><dd>{known.archived ? "Archived. It takes no fixes" : "Open"}</dd></div>
      </dl></div>}
      {repo && <><pre className="ra-text" tabIndex={0}>{askFor(repo, goal)}</pre>
        <p className="ra-go"><button type="button" className="button" aria-live="polite" onClick={() => { void copy(askFor(repo, goal)); countEvent(`repo-ask/${goal}`); }}>{word === "Copied" ? "Copied. Paste it in Claude" : word === "Copy" ? "Copy the message" : word}</button><a className="button quiet" href="https://claude.ai/new" target="_blank" rel="noopener noreferrer">Open Claude<span className="sr-only"> (opens in a new tab)</span></a>{goal === "fix" && <a className="button quiet" href={`https://github.com/${repo.split("/").map(encodeURIComponent).join("/")}/contribute`} target="_blank" rel="noopener noreferrer">Good first issues<span className="sr-only"> (opens in a new tab)</span></a>}</p></>}
      <p className="fine">Your browser asks GitHub for these facts. We do not see the link.</p>
    </div>
  );
}

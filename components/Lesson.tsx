import { Away } from "@/components/Away";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { Code } from "@/components/Code";
import { Figure } from "@/components/Figures";
import { Finish } from "@/components/Progress";
import { PromptBuilder } from "@/components/PromptBuilder";
import { Quiz } from "@/components/Quiz";
import { Deck } from "@/components/Deck";
import { Pieces } from "@/components/Pieces";
import type { Link as Source, Piece, Prompt, Question, Source as Resource } from "@/content/types";
import { site } from "@/lib/site";

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const checkedLabel = (item: Source) => (item.checked ? `Page checked ${formatDate(item.checked)}` : "Not checked recently");

function ResourceRow({ item, kind }: { item: Resource; kind: string }) {
  return (
    <li>
      <span className="kind">{kind}</span>
      <div>
        <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}<Away url={item.url} /></a>
        <p className="by">{item.by}</p>
        <p>{item.why}</p>
        <p className="by">{checkedLabel(item)}</p>
      </div>
    </li>
  );
}

type Body = { lesson: Piece[]; mistake: string; watch?: Resource; read: Resource[]; terminal?: string; template?: string; prompt?: Prompt; example?: string; build: { task: string; done: string[] }; quiz: Question[] };

/** Shared by foundation modules and role lessons. */
export function Lesson({ id, codeFile, body, first, siblings, next, figure }: {
  id: string; codeFile: string; body: Body; first: ReactNode; siblings: string[];
  next: { href: string; label: string }; figure: string;
}) {
  const code = body.prompt ? "" : readFileSync(path.join(process.cwd(), "content/code", codeFile), "utf8").trim();
  return (
    <>
      <section aria-labelledby="first" className="first">
        <h2 id="first">The 20% to know first</h2>
        {first}
      </section>

      <section aria-labelledby="deeper">
        {body.prompt ? <Deck id={id} pieces={body.lesson} /> : <Pieces id={id} pieces={body.lesson} />}
        <Figure slug={figure} />
        <p className="mistake"><b>Common mistake.</b> {body.mistake}</p>
      </section>

      {body.prompt && (
        <section aria-labelledby="run">
          <h2 id="run">Do it now</h2>
          <PromptBuilder key={id} prompt={body.prompt} />
        </section>
      )}
      {!body.prompt && <section aria-labelledby="run">
        <h2 id="run">Run</h2>
        {body.template && (
          <>
            <p>Copy this into a file and give it to your AI tool. Change it as you learn.</p>
            <Code code={readFileSync(path.join(process.cwd(), body.template), "utf8").trim()} label="Reusable workflow file" plain />
          </>
        )}
        {body.terminal && <Code code={body.terminal} label="Terminal commands" />}
        {body.example && <p>See a finished one: <a href={`${site.repo}/tree/main/${body.example}`}>a complete example task</a>. The sample below shows the idea without Docker.</p>}
        <Code code={code} />
        <p className="fine">All samples share one <a href={`${site.repo}/blob/main/requirements.txt`}>list of packages to install</a>.</p>
      </section>}

      <section aria-labelledby="study">
        <h2 id="study">Study</h2>
        <ul className="resources">
          {body.watch && <ResourceRow item={body.watch} kind="Watch" />}
          {body.read.map((r) => <ResourceRow key={r.url} item={r} kind="Read" />)}
        </ul>
      </section>

      <section aria-labelledby="build">
        <h2 id="build">{body.prompt ? "Use it for real" : "Build"}</h2>
        <p>{body.build.task}</p>
        <p>You are finished when:</p>
        <ul className="criteria">{body.build.done.map((d) => <li key={d}>{d}</li>)}</ul>
      </section>

      <section aria-labelledby="check">
        <h2 id="check">Check</h2>
        <Quiz key={id} questions={body.quiz} />
      </section>

      <Finish id={id} siblings={siblings} next={next} />
    </>
  );
}

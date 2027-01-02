import "@/app/styles/prompts.css";
import { FirstWords } from "@/components/FirstWords";
import { jobWords } from "@/content/first-words";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { CopyBox } from "@/components/CopyBox";
import { EffectFilm } from "@/components/EffectFilm";
import { NextStep } from "@/components/NextStep";
import { PromptDesk } from "@/components/PromptDesk";
import { effectOf, effects } from "@/content/effects";
import { promptOf, prompts } from "@/content/prompts";
import { scenes, shotPrompt } from "@/content/scenes";
import { promptDoor } from "@/lib/prompt-doors";
import { short, Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => [...prompts, ...effects].map(({ id }) => ({ id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params, p = promptOf(id), e = effectOf(id);
  return { title: p ? `${p.name}: a prompt you can change` : `${e!.name}: see it, and get the prompt`, description: short(p ? `${p.line} See the result, put in your own words and copy the prompt. Free.` : `${e!.means} Good for: ${e!.use.toLowerCase()}. Watch the film, put in your words and copy the whole prompt.`), ...shareCard("prompts"), alternates: { canonical: `${site.url}/prompts/${id}/` } };
}
const Small = ({ list }: { list: string[] }) => <ul className="pl-grid pl-small">{list.map((id) => { const e = effectOf(id)!; return <li key={id} data-card><Link href={`/prompts/${id}/`}><EffectFilm id={id} name={e.name} /><strong>{e.name}</strong><span>{e.means}</span></Link></li>; })}</ul>;
const mp4 = <> For an MP4 file, use an app that works in a folder, such as Claude Code or Codex, together with <a href="https://github.com/heygen-com/hyperframes" target="_blank" rel="noopener noreferrer">HyperFrames<span className="sr-only"> (opens in a new tab)</span></a>. It is free and open source.</>;
const Where = ({ film }: { film: boolean }) => <section aria-labelledby="where"><h2 id="where">Where to paste it</h2><p>In any AI app that writes code, such as Claude, ChatGPT or Gemini. It needs nothing else from this page. You get a page that plays in your browser.{film && mp4}</p></section>;

export default async function PromptPage({ params }: Props) {
  const { id } = await params, p = promptOf(id), e = effectOf(id), name = (p ?? e)!.name, room = p ? "ready" : e!.kind, from = promptDoor(room);
  const top = <><Trail to={[["Build", "/build/"], ["Design and prompts", "/prompts/"], [from.name, `/prompts/${room}/`], [name, `/prompts/${id}/`]]} /><nav className="crumbs" aria-label="You are here"><Link href="/prompts/">Design and prompts</Link><Link href={`/prompts/${room}/`}>{from.name}</Link></nav></>;
  const end = (p ?? e)!.kind === "video" ? <NextStep href="/video/" line="Or change a finished film." name="Make a short video" /> : <NextStep href="/build/internship-portfolio/" line="You have an effect. Now use it." name="Build one page you can show" />;
  if (p) return (
    <div className="pl wrap">{top}
      <h1>{p.name}</h1><p className="lead">{p.line}</p>{p.id === "talking-reel" && <FirstWords words={jobWords["talking-video"]} />}
      <PromptDesk id={p.id} name={p.name} text={p.text} blanks={p.blanks} note="We drew this in code, following the prompt. It shows your words. The AI you use draws its own version." />
      <Where film={p.kind === "video"} />
      <section aria-labelledby="uses"><h2 id="uses">The effects in it</h2><Small list={p.uses} /></section>
      {end}
    </div>
  );
  const x = e!, near = effects.filter((y) => y.kind === x.kind && y.group === x.group && y.id !== x.id).slice(0, 4), film = x.kind === "video";
  return (
    <div className="pl wrap">{top}
      <h1>{x.name}</h1><p className="lead">{x.means}</p>
      <PromptDesk id={x.id} name={x.name} text={shotPrompt(x)} blanks={scenes[x.id].blanks} film note={"Our film shows the example words. Your words go into the prompt."}>
        <details className="pt-about"><summary>When to use it</summary><dl className="pl-facts">{x.also && <div><dt>Also called</dt><dd>{x.also[0].toUpperCase() + x.also.slice(1)}</dd></div>}<div><dt>Good for</dt><dd>{x.use}</dd></div><div><dt>Not for</dt><dd>{x.not}</dd></div></dl></details>
      </PromptDesk>
      <Where film={film} />
      <section aria-labelledby="line"><h2 id="line">You already have a prompt?</h2><CopyBox label="Then add only this" text={x.line} /></section>
      <section aria-labelledby="near"><h2 id="near">More for {x.group.toLowerCase()}</h2><Small list={near.map((y) => y.id)} /></section>
      {end}
    </div>
  );
}

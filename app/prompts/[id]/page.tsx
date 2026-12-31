import "@/app/styles/prompts.css";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { CopyBox } from "@/components/CopyBox";
import { Preview } from "@/components/Preview";
import { PromptDesk } from "@/components/PromptDesk";
import { effectOf, effects } from "@/content/effects";
import { promptOf, prompts } from "@/content/prompts";
import { short, Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => [...prompts, ...effects].map(({ id }) => ({ id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params, p = promptOf(id), e = effectOf(id);
  return { title: p ? `${p.name}: a prompt you can change` : `${e!.name}: see it, and get the prompt`, description: short(p ? `${p.line} See the result, put in your own words and copy the prompt. Free.` : `${e!.means} Good for: ${e!.use.toLowerCase()}. With a moving picture and the exact words for your prompt.`), ...shareCard("prompts"), alternates: { canonical: `${site.url}/prompts/${id}/` } };
}
const Small = ({ list }: { list: { id: string; name: string; text: string }[] }) => <ul className="pl-grid pl-small">{list.map((x) => <li key={x.id} data-card><Link href={`/prompts/${x.id}/`}><Preview id={x.id} name={x.name} /><strong>{x.name}</strong><span>{x.text}</span></Link></li>)}</ul>;
const effect = (id: string) => { const e = effectOf(id)!; return { id, name: e.name, text: e.means }; };

export default async function PromptPage({ params }: Props) {
  const { id } = await params, p = promptOf(id), e = effectOf(id), name = (p ?? e)!.name;
  const top = <><Trail to={[["Build", "/build/"], ["Prompts", "/prompts/"], [name, `/prompts/${id}/`]]} /><nav className="crumbs" aria-label="You are here"><Link href="/build/">Build</Link><Link href="/prompts/">Prompts</Link></nav></>;
  if (p) return (
    <div className="pl wrap">{top}
      <h1>{p.name}</h1><p className="lead">{p.line}</p>
      <PromptDesk p={p} />
      <section aria-labelledby="where"><h2 id="where">Where to paste it</h2><p>In any AI app that writes code, such as Claude, ChatGPT or Gemini. You get a page that plays in your browser.{p.kind === "video" && <> For an MP4 file, use an app that works in a folder, such as Claude Code or Codex, together with <a href="https://github.com/heygen-com/hyperframes" target="_blank" rel="noopener noreferrer">HyperFrames<span className="sr-only"> (opens in a new tab)</span></a>. It is free and open source.</>}</p></section>
      <section aria-labelledby="uses"><h2 id="uses">The effects in it</h2><Small list={p.uses.map(effect)} /></section>
    </div>
  );
  const x = e!, near = effects.filter((y) => y.kind === x.kind && y.group === x.group && y.id !== x.id).slice(0, 4), inside = prompts.filter((y) => y.uses.includes(x.id));
  return (
    <div className="pl wrap">{top}
      <h1>{x.name}</h1><p className="lead">{x.means}</p>
      <div className="pd pd-effect">
        <div className="pd-see"><Preview id={x.id} name={x.name} big /></div>
        <div className="pd-write">
          <dl className="pl-facts">{x.also && <div><dt>Also called</dt><dd>{x.also[0].toUpperCase() + x.also.slice(1)}</dd></div>}<div><dt>Good for</dt><dd>{x.use}</dd></div><div><dt>Not for</dt><dd>{x.not}</dd></div></dl>
          <CopyBox label="Add this to your prompt" text={x.line} />
          <p><Link className="button" href={`/prompts/build/${x.kind}/?with=${x.id}`}>Build a prompt with it</Link></p>
        </div>
      </div>
      {inside.length > 0 && <section aria-labelledby="inside"><h2 id="inside">Finished prompts with it</h2><Small list={inside.map((y) => ({ id: y.id, name: y.name, text: y.line }))} /></section>}
      <section aria-labelledby="near"><h2 id="near">More for {x.group.toLowerCase()}</h2><Small list={near.map((y) => effect(y.id))} /></section>
    </div>
  );
}

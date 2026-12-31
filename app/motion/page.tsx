import "@/app/styles/prompts.css";
import "@/app/styles/parts.css";
import type { Metadata } from "next";
import { EffectFilm } from "@/components/EffectFilm";
import { Finder } from "@/components/Finder";
import Link from "@/components/Go";
import { Cards, Group, More, slug } from "@/components/PartPage";
import { SceneCard } from "@/components/SceneCard";
import { effects } from "@/content/effects";
import { motionMore } from "@/content/ux/more";
import { motions } from "@/content/ux/motion";
import { flat } from "@/lib/job-filter";
import { motionCount } from "@/lib/prompt-doors";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";
import { modules } from "@/lib/studio/scenes";

const groups = [...new Set(motions.map((p) => p.group))], films = [["website", "Page effects", "Each has a whole prompt."], ["video", "Camera and cuts", "Each has a whole prompt."]] as const;
export const metadata: Metadata = { title: `Motion library: ${motionCount} movements with code and prompts`, description: `${motionCount} movements for pages and films: moving words, backgrounds, buttons, loading, camera moves and whole scenes. Watch each one and copy the code or a prompt. Free.`, ...shareCard("motion"), alternates: { canonical: `${site.url}/motion/` } };
export default function Motion() {
  return (
    <div className="pl wrap">
      <Trail to={[["Build", "/build/"], ["Design and prompts", "/prompts/"], ["Motion library", "/motion/"]]} />
      <nav className="crumbs" aria-label="You are here"><Link href="/build/">Build</Link><Link href="/prompts/">Design and prompts</Link></nav>
      <h1>Motion library</h1><p className="lead">{motionCount} ways to make a page or a film move. Open one to watch it, then copy the code or a prompt.</p>
      <Finder groups={[...groups.map((g): [string, string] => [slug(g), g]), ...films.map(([, n]): [string, string] => [slug(n), n]), ["film-scenes", "Film scenes"]]} count={motionCount} tries={["letters", "loading"]}>
        {groups.map((g) => { const list = motions.filter((p) => p.group === g); return <Group key={g} id={slug(g)} name={g} count={list.length}><Cards list={list} room="motion" /></Group>; })}
        {films.map(([k, n]) => <Group key={k} id={slug(n)} name={n} count={effects.filter((e) => e.kind === k).length}><ul className="pl-grid pt-grid">{effects.filter((e) => e.kind === k).map((e) => <li key={e.id} data-card data-find={flat(`${e.name} ${e.also ?? ""} ${e.means} ${e.group}`)}><Link href={`/prompts/${e.id}/`}><EffectFilm id={e.id} name={e.name} /><strong>{e.name}</strong><span>{e.means}</span></Link></li>)}</ul></Group>)}
        <Group id="film-scenes" name="Film scenes" count={modules.length}><ul className="pl-grid pt-grid">{modules.map((m) => <li key={m.id} data-card data-find={flat(`${m.name} ${m.line}`)}><Link href={`/video/#scene=${m.id}`}><SceneCard id={m.id} name={m.name} /><strong>{m.name}</strong><span>{m.line}</span></Link></li>)}</ul></Group>
      </Finder>
      <section aria-labelledby="more"><h2 id="more">Whole libraries to go further</h2><More list={motionMore} /><p className="pl-also"><Link href="/video/">Make a short video</Link><Link href="/ux/">UX library</Link><Link href="/prompts/">Prompts</Link></p></section>
    </div>
  );
}

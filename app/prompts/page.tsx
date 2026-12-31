import "@/app/styles/prompts.css";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { Preview } from "@/components/Preview";
import { MyCopies } from "@/components/PromptBits";
import { EffectGrid } from "@/components/PromptLibrary";
import { effects } from "@/content/effects";
import { makers } from "@/content/makers";
import { prompts } from "@/content/prompts";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Prompts you can see",
  description: `${prompts.length} finished prompts and ${effects.length} effects for videos and websites, each with a moving picture. Change the words, copy the prompt. Free, no login.`,
  ...shareCard("prompts"),
  alternates: { canonical: `${site.url}/prompts/` },
};

export default function Prompts() {
  return (
    <div className="pl wrap">
      <Trail to={[["Build", "/build/"], ["Prompts", "/prompts/"]]} />
      <nav className="crumbs" aria-label="You are here"><Link href="/build/">Build</Link></nav>
      <h1>See it first. Then copy the prompt</h1>
      <p className="lead">You know how it should look, but not what it is called. Find it here, change the words and paste it into your AI app.</p>
      <p className="pl-jump"><a className="button" href="#ready">Finished prompts</a><a className="button quiet" href="#effects">Effects by name</a><a className="button quiet" href="#build">Build your own</a></p>
      <MyCopies />
      <section id="ready" aria-labelledby="ready-title"><h2 id="ready-title">Finished prompts</h2><p className="muted">Open one, put in your words, and watch the picture change.</p>
        <ul className="pl-grid">{prompts.map((p) => <li key={p.id} data-card><Link href={`/prompts/${p.id}/`}><Preview id={p.id} name={p.name} /><strong>{p.name}</strong><span>{p.line}</span></Link></li>)}</ul></section>
      <section id="effects" aria-labelledby="effects-title"><h2 id="effects-title">Effects by name</h2><p className="muted">Add up to six. We put them into one prompt, each with its exact instruction.</p>
        <EffectGrid list={effects.map(({ id, kind, group, name, also, means }) => ({ id, kind, group, name, also, means }))} /></section>
      <section id="build" aria-labelledby="build-title"><h2 id="build-title">Build your own</h2><p className="muted">Say what you need, choose a few words, and get one clear prompt.</p>
        <ul className="pl-make">{makers.map((m) => <li key={m.slug}><Link href={`/prompts/build/${m.slug}/`}><strong>{m.name}</strong><span>{m.line}</span></Link></li>)}</ul></section>
    </div>
  );
}

import "@/app/styles/prompts.css";
import type { Metadata } from "next";
import { EffectFilm } from "@/components/EffectFilm";
import Link from "@/components/Go";
import { MyCopies } from "@/components/PromptBits";
import { effects } from "@/content/effects";
import { prompts } from "@/content/prompts";
import { promptDoors } from "@/lib/prompt-doors";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Prompts you can see",
  description: `${effects.length} effects and ${prompts.length} finished prompts for videos and websites. Watch each one, change the words and copy the whole prompt. Free, no login.`,
  ...shareCard("prompts"),
  alternates: { canonical: `${site.url}/prompts/` },
};

export default function Prompts() {
  return (
    <div className="pl wrap">
      <Trail to={[["Build", "/build/"], ["Prompts", "/prompts/"]]} />
      <nav className="crumbs" aria-label="You are here"><Link href="/build/">Build</Link></nav>
      <h1>See it first. Then copy the prompt</h1>
      <p className="lead">You know how it should look, but not what it is called. What do you want to make?</p>
      <ul className="pl-doors">{promptDoors.map((d, i) => <li key={d.id} data-card><Link href={`/prompts/${d.id}/`}><EffectFilm id={d.film} name={d.name} now={i < 2} /><strong>{d.name}</strong><span>{d.line}</span></Link></li>)}</ul>
      <MyCopies />
      <p className="pl-also"><Link href="/connect/#prompts">Use the library inside Claude, Codex or Gemini</Link></p>
    </div>
  );
}

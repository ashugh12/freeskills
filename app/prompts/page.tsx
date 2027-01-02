import "@/app/styles/prompts.css";
import "@/app/styles/parts.css";
import type { Metadata } from "next";
import { EffectFilm } from "@/components/EffectFilm";
import Link from "@/components/Go";
import { SceneCard } from "@/components/SceneCard";
import { MyCopies } from "@/components/PromptBits";
import { ideaOf } from "@/content/ideas";
import { effects } from "@/content/effects";
import { prompts } from "@/content/prompts";
import { Live } from "@/components/Live";
import { libraries, promptDoors } from "@/lib/prompt-doors";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Design and prompts you can see",
  description: `${effects.length} effects and ${prompts.length} finished prompts for videos and websites. Watch each one, change the words and copy the whole prompt. Free, no login.`,
  ...shareCard("prompts"),
  alternates: { canonical: `${site.url}/prompts/` },
};

export default function Prompts() {
  return (
    <div className="pl wrap">
      <Trail to={[["Build", "/build/"], ["Design and prompts", "/prompts/"]]} />
      <nav className="crumbs" aria-label="You are here"><Link href="/build/">Build</Link></nav>
      <h1>Design and prompts</h1>
      <p className="lead">See it first, then copy it. What do you want to make?</p>
      <ul className="pl-doors">{libraries.map((l) => <li key={l.href} data-card><Link href={l.href}><Live html={l.show.html} css={l.show.css} name={l.show.name} /><strong>{l.name}</strong><span>{l.line}</span></Link></li>)}{promptDoors.map((d, i) => <li key={d.id} data-card><Link href={`/prompts/${d.id}/`}>{d.id === "app" ? <Live html={ideaOf("overview-screen")!.html} name={d.name} /> : <EffectFilm id={d.film} name={d.name} now={i < 0} />}<strong>{d.name}</strong><span>{d.line}</span></Link></li>)}<li data-card><Link href="/video/"><SceneCard id="still-mark" name="A short film" /><strong>Make a short video</strong><span>Change the words of a finished film, and save it with sound.</span></Link></li></ul>
      <MyCopies />
      <p className="pl-also"><Link href="/prompts/production/">Make your app ready for real users</Link><Link href="/connect/#prompts">Use the library inside Claude, Codex or Gemini</Link></p>
    </div>
  );
}

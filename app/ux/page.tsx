import "@/app/styles/prompts.css";
import "@/app/styles/parts.css";
import type { Metadata } from "next";
import { Finder } from "@/components/Finder";
import Link from "@/components/Go";
import { Cards, Group, More, slug } from "@/components/PartPage";
import { pieces } from "@/content/ux";
import { uxMore } from "@/content/ux/more";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

const groups = [...new Set(pieces.map((p) => p.group))];
export const metadata: Metadata = { title: `UX library: ${pieces.length} parts with code, Figma and prompts`, description: `${pieces.length} parts for apps and websites: buttons, forms, cards, tables, charts, chat and checkout. Try each one, then copy its code, its Figma layers or a prompt. Free.`, ...shareCard("ux"), alternates: { canonical: `${site.url}/ux/` } };
export default function Ux() {
  return (
    <div className="pl wrap">
      <Trail to={[["Build", "/build/"], ["Design and prompts", "/prompts/"], ["UX library", "/ux/"]]} />
      <nav className="crumbs" aria-label="You are here"><Link href="/build/">Build</Link><Link href="/prompts/">Design and prompts</Link></nav>
      <h1>UX library</h1><p className="lead">{pieces.length} parts for apps and websites. Open one, try it, then copy the code, the Figma layers or a prompt. New: <Link href="/ux/laws/">20 UX laws you can see</Link>.</p>
      <Finder groups={groups.map((g) => [slug(g), g])} count={pieces.length} tries={["password", "price"]}>{groups.map((g) => { const list = pieces.filter((p) => p.group === g); return <Group key={g} id={slug(g)} name={g} count={list.length}><Cards list={list} room="ux" /></Group>; })}</Finder>
      <section aria-labelledby="more"><h2 id="more">Whole libraries to go further</h2><More list={uxMore} /><p className="pl-also"><Link href="/ux/laws/">UX laws you can see</Link><Link href="/ai-skills/design/">Design skills for your AI</Link><Link href="/motion/">Motion library</Link><Link href="/prompts/app/">App parts and screens, as prompts</Link></p></section>
    </div>
  );
}

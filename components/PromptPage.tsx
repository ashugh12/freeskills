import "@/app/styles/prompts.css";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { promptDoor, promptDoors } from "@/lib/prompt-doors";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const roomMeta = (id: string, description: string): Metadata => ({ title: promptDoor(id).title, description, ...shareCard("prompts"), alternates: { canonical: `${site.url}/prompts/${id}/` } });
/** The frame of one room: where you are, its name, and the way to the other rooms at the end. */
export function PromptRoom({ id, children }: { id: string; children: React.ReactNode }) {
  const d = promptDoor(id);
  return (
    <div className="pl wrap">
      <Trail to={[["Build", "/build/"], ["Design and prompts", "/prompts/"], [d.name, `/prompts/${id}/`]]} />
      <nav className="crumbs" aria-label="You are here"><Link href="/build/">Build</Link><Link href="/prompts/">Design and prompts</Link></nav>
      <h1>{d.title}</h1><p className="lead">{d.lead}</p>
      {children}
      <nav className="pl-else" aria-label="More prompts"><Link href="/ux/">UX library</Link><Link href="/motion/">Motion library</Link>{promptDoors.filter((x) => x.id !== id).map((x) => <Link key={x.id} href={`/prompts/${x.id}/`}>{x.name}</Link>)}</nav>
    </div>
  );
}

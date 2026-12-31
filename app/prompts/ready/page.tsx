import Link from "@/components/Go";
import { Preview } from "@/components/Preview";
import { PromptRoom, roomMeta } from "@/components/PromptPage";
import { prompts } from "@/content/prompts";

export const metadata = roomMeta("ready", `${prompts.length} finished prompts for videos and web pages. Put in your own words, watch the picture change, and copy. Free, no login.`);
const rooms = [["video", "For a video"], ["website", "For a website"]] as const;
export default function Page() {
  return <PromptRoom id="ready">{rooms.map(([k, name]) => <section key={k} aria-labelledby={k}><h2 id={k}>{name}</h2><ul className="pl-grid">{prompts.filter((p) => p.kind === k).map((p) => <li key={p.id} data-card><Link href={`/prompts/${p.id}/`}><Preview id={p.id} name={p.name} /><strong>{p.name}</strong><span>{p.line}</span></Link></li>)}</ul></section>)}</PromptRoom>;
}

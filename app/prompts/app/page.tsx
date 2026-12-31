import "@/app/styles/parts.css";
import { Finder } from "@/components/Finder";
import { Cards, slug } from "@/components/PartPage";
import { PromptRoom, roomMeta } from "@/components/PromptPage";
import { ideas } from "@/content/ideas";

const groups = [...new Set(ideas.map((p) => p.group))];
export const metadata = roomMeta("app", `${ideas.length} parts and screens for apps, from a money field to a whole calendar. See each one, put in your words and copy a whole prompt. Free, no login.`);
export default function Page() {
  return <PromptRoom id="app"><Finder groups={groups.map((g) => [slug(g), g])} count={ideas.length} tries={["calendar", "price"]}>{groups.map((g) => <section key={g} id={slug(g)} aria-label={g}><h2>{g}</h2><Cards list={ideas.filter((p) => p.group === g)} room="app" /></section>)}</Finder></PromptRoom>;
}

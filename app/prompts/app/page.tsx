import "@/app/styles/parts.css";
import { Finder } from "@/components/Finder";
import { Cards, Group, slug } from "@/components/PartPage";
import { PromptRoom, roomMeta } from "@/components/PromptPage";
import { ideas } from "@/content/ideas";

const groups = [...new Set(ideas.map((p) => p.group))];
export const metadata = roomMeta("app", `${ideas.length} parts and screens for apps, from a money field to a whole calendar. See each one, put in your words and copy a whole prompt. Free, no login.`);
export default function Page() {
  return <PromptRoom id="app"><Finder groups={groups.map((g) => [slug(g), g])} count={ideas.length} tries={["calendar", "price"]}>{groups.map((g) => { const list = ideas.filter((p) => p.group === g); return <Group key={g} id={slug(g)} name={g} count={list.length}><Cards list={list} room="app" /></Group>; })}</Finder></PromptRoom>;
}

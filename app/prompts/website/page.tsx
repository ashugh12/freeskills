import { EffectGrid } from "@/components/PromptLibrary";
import { PromptRoom, roomMeta } from "@/components/PromptPage";
import { effects } from "@/content/effects";

const list = effects.filter((e) => e.kind === "website").map(({ id, group, name, also, means }) => ({ id, group, name, also, means })), n = list.length;
export const metadata = roomMeta("website", `${n} effects for web pages, from split-flap text to sticky cards. Watch each one on a real page and copy a whole prompt for it. Free.`);
export default function Page() { return <PromptRoom id="website"><EffectGrid kind="website" list={list} tries={["letter", "scroll"]} /></PromptRoom>; }

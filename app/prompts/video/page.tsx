import { EffectGrid } from "@/components/PromptLibrary";
import { JobSkill } from "@/components/JobSkill";
import { PromptRoom, roomMeta } from "@/components/PromptPage";
import { effects } from "@/content/effects";

const list = effects.filter((e) => e.kind === "video").map(({ id, group, name, also, means }) => ({ id, group, name, also, means })), n = list.length;
export const metadata = roomMeta("video", `${n} effects for videos made with code, from dolly zoom to paper cut. Watch each one as a short 3D film and copy a whole prompt for it. Free.`);
export default function Page() { return <PromptRoom id="video"><EffectGrid kind="video" list={list} tries={["zoom", "text"]} /><JobSkill name="talking-video" /></PromptRoom>; }

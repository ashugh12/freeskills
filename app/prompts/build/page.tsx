import Link from "@/components/Go";
import { PromptRoom, roomMeta } from "@/components/PromptPage";
import { makers } from "@/content/makers";

export const metadata = roomMeta("build", "Say what you need, choose up to six exact words and copy one clear prompt. For video, websites, frontend, psychology and quant. Free.");
export default function Page() {
  return <PromptRoom id="build"><ul className="pl-make">{makers.map((m) => <li key={m.slug}><Link href={`/prompts/build/${m.slug}/`}><strong>{m.name}</strong><span>{m.line}</span></Link></li>)}</ul></PromptRoom>;
}

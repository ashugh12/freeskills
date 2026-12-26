import { branches } from "@/content/branches";
import { subjects } from "@/content/people/subjects";
import { skills } from "@/content/skills";
import { skillFile } from "@/lib/skill-file";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => [...[...skills, ...branches].map((x) => x.slug), "humanities", ...subjects.map((s) => `hu-${s.id}`)].map((slug) => ({ file: `${slug}.md` }));
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  return new Response(skillFile((await params).file.replace(/\.md$/, "")), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}

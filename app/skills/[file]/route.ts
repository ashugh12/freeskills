import { installName } from "@/lib/install";
import { ownSkills, slugs } from "@/lib/skill-list";
import { skillFile } from "@/lib/skill-file";
import { skillZip } from "@/lib/skill-zip";

/** backend.md is the whole skill as one text. learn-backend.zip is the short one with its files, for the Claude app. */
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => [...slugs.flatMap((slug) => [{ file: `${slug}.md` }, { file: `${installName(slug)}.zip` }]), ...ownSkills.map((name) => ({ file: `${name}.zip` }))];
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (file.endsWith(".zip")) return new Response(skillZip(file.slice(0, -4)), { headers: { "content-type": "application/zip" } });
  return new Response(skillFile(file.replace(/\.md$/, "")), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}

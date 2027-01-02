import { aiJobs } from "@/content/ai-jobs";
import type { MetadataRoute } from "next";
import { aiGroups } from "@/content/ai-skills";
import { effects } from "@/content/effects";
import { makers } from "@/content/makers";
import { prompts } from "@/content/prompts";
import { ideas } from "@/content/ideas";
import { pieces } from "@/content/ux";
import { motions } from "@/content/ux/motion";
import { promptDoors } from "@/lib/prompt-doors";
import { builds } from "@/content/build";
import { doors } from "@/content/explore";
import { modules } from "@/content";
import { tracks } from "@/content/tracks";
import { repoGuides } from "@/content/repo-guides";
import { subjects } from "@/content/people/subjects";
import { reads as people } from "@/content/people/humanities";
import { libraries } from "@/lib/reads";
import { pickReads, picks } from "@/content/picks";
import { skills } from "@/content/skills";
import { branches } from "@/content/branches";
import { fields } from "@/content/fields";
import { listed } from "@/components/MagicPage";
import { has, langs } from "@/lib/lang";
import { countries } from "@/lib/country";
import { basics } from "@/content/basics";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const english = ["/", "/learn/", "/evaluation-methods/", "/basics/", ...basics.map((b) => `/basics/${b.id}/`), "/explore/", ...doors.map((d) => `/explore/${d.id}/`), "/build/", "/video/", "/ux/", "/ux/laws/", "/colours/", "/prompts/posts/", ...pieces.map((p) => `/ux/${p.id}/`), "/motion/", ...motions.map((p) => `/motion/${p.id}/`), "/prompts/", "/prompts/production/", ...ideas.map((p) => `/prompts/app/${p.id}/`), ...promptDoors.map((d) => `/prompts/${d.id}/`), ...[...effects, ...prompts].map((x) => `/prompts/${x.id}/`), ...makers.map((m) => `/prompts/build/${m.slug}/`), ...builds.map((b) => `/build/${b.id}/`), "/earn/", "/jobs/", "/jobs/full-time/", "/jobs/internships/", ...countries.map((c) => `/jobs/in/${c.slug}/`), ...fields.map((f) => `/fields/${f.id}/`), "/fields/humanities/words/", ...subjects.flatMap((s) => [`/fields/humanities/${s.id}/`, `/fields/humanities/${s.id}/words/`]), ...people.map((r) => `/fields/humanities/${r.slug}/`), "/tech/", ...[...skills, ...branches].map((b) => `/tech/${b.slug}/`), ...Object.entries(libraries).flatMap(([k, l]) => l.reads.map((x) => `/tech/${k}/${x.slug}/`)), ...[...skills, ...branches].map((k) => `/tech/${k.slug}/words/`), "/connect/", "/ai-skills/", ...aiJobs.map((j) => `/ai-skills/for/${j.id}/`), ...aiGroups.map((g) => `/ai-skills/${g.id}/`), ...picks.flatMap((p) => [`/picks/${p.id}/`, `/picks/${p.id}/words/`, ...pickReads(p).map((r) => `/picks/${p.id}/${r.slug}/`)]), "/platforms/", "/read-a-repo/", "/github/", ...listed.map((t) => `/github/${t.id}/`), "/repos/", "/foundations/", "/project/", "/about/", ...Object.values(repoGuides).map((g) => `/repos/${g.slug}/`), ...tracks.flatMap((t) => [`/roles/${t.slug}/`, ...t.lessons.map((l) => `/roles/${l.id}/`)]), ...modules.map((m) => `/learn/${m.slug}/`)];
  return [...english, ...langs.filter((l) => l.id !== "en").flatMap((l) => english.filter((p) => has(l.id, p)).map((p) => `/${l.id}${p}`))].map((p) => ({ url: site.url + p }));
}

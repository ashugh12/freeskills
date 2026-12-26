import type { Metadata } from "next";
import { SkillPage } from "@/components/SkillPage";
import { skill } from "@/content/skills";
import { languages } from "@/lib/lang";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Frontend engineer बनें, हिन्दी में, free", description: "Frontend के 120 से ज़्यादा keywords आसान हिन्दी में, सही क्रम में free courses, project, interview के शब्द और jobs।", alternates: languages(site.url, "/hi/tech/frontend/") };
export default function Page() { return <SkillPage k={skill("frontend")!} lang="hi" />; }

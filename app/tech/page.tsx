import { SkillSwitch } from "@/components/SkillSwitch";
import type { Metadata } from "next";
import { Choose } from "@/components/Branches";
import { areaTiles } from "@/lib/branch-tiles";
import { languages } from "@/lib/lang";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pick one tech skill and get good at it, free",
  description: "Frontend, backend, AI agents, cloud, civil, mechanical and more. Choose one skill and take it step by step, with free courses, a project and real jobs.",
  ...shareCard("skills"),
  alternates: languages(site.url, "/tech/"),
};
export default function Tech() { return <><div className="wrap sw-row"><SkillSwitch on="me" /></div><Choose areas={areaTiles} /></>; }

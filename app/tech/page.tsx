import type { Metadata } from "next";
import { Choose } from "@/components/Branches";
import { areaTiles } from "@/lib/branch-tiles";
import { languages } from "@/lib/lang";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pick one tech skill and get good at it, free",
  description: "Frontend, backend, cloud, AI agents, inference, quant, civil, mechanical and more. Choose one skill and take it step by step: foundations, tools, a project, hackathons, jobs and daily practice.",
  alternates: languages(site.url, "/tech/"),
};
export default function Tech() { return <Choose areas={areaTiles} />; }

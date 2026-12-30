import type { Metadata } from "next";
import { LearnPage } from "@/components/LearnPage";
import { languages } from "@/lib/lang";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Find what to learn next",
  description: "Browse free learning paths, or answer a few short questions and get one first step that fits your goal and your time.",
  ...shareCard("learn"),
  alternates: languages(site.url, "/learn/"),
};

export default function Learn() { return <LearnPage />; }

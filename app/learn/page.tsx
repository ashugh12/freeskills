import type { Metadata } from "next";
import { LearnPage } from "@/components/LearnPage";
import { languages } from "@/lib/lang";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Find what to learn next",
  description: "Answer four questions and get a short plan: free lessons, certificates, hackathons and paid work that fit you.",
  ...shareCard("learn"),
  alternates: languages(site.url, "/learn/"),
};

export default function Learn() { return <LearnPage />; }

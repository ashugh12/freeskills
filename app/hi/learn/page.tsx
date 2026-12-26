import type { Metadata } from "next";
import { LearnPage } from "@/components/LearnPage";
import { languages } from "@/lib/lang";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "आगे क्या सीखें", description: "चार सवालों के जवाब दें और अपना छोटा सा plan पाएँ: free lessons, certificates, hackathons और paid काम।", alternates: languages(site.url, "/hi/learn/") };
export default function Learn() { return <LearnPage lang="hi" />; }

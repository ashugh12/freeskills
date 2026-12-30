import type { Metadata } from "next";
import { listed, MagicPage } from "@/components/MagicPage";
import { shareCard } from "@/lib/share";
import { short } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "GitHub Magic: find the best repos to learn from",
  description: short(`Say a word such as eval or react, and get ten GitHub repositories scored for relevance, depth and structure. ${listed.length} topics, free, no login.`),
  ...shareCard("github"),
  alternates: { canonical: `${site.url}/github/` },
};
export default function Page() { return <MagicPage />; }

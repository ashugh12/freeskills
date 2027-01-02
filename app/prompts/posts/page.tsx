import "@/app/styles/prompts.css";
import "@/app/styles/colours.css";
import type { Metadata } from "next";
import { FirstWords } from "@/components/FirstWords";
import { JobSkill } from "@/components/JobSkill";
import { Posts } from "@/components/Posts";
import { jobWords } from "@/content/first-words";
import { posts } from "@/content/posts";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `What to post: ${posts.length} ideas with your own words in them`, description: `${posts.length} kinds of posts for X, LinkedIn or Instagram: to get noticed, to earn trust and to get a yes. Type your topic and every example changes. Free, with a prompt for your AI.`, ...shareCard("posts"), alternates: { canonical: `${site.url}/prompts/posts/` } };
export default function Page() {
  return (
    <div className="methods-page ready wrap">
      <Trail to={[["Build", "/build/"], ["Design and prompts", "/prompts/"], ["What to post", "/prompts/posts/"]]} />
      <h1>What should you post today?</h1>
      <p className="lead">{posts.length} ideas, sorted by what you want. Type your topic, and each first line is about you.</p>
      <FirstWords words={jobWords["post-ideas"]} />
      <Posts />
      <JobSkill name="post-ideas" />
    </div>
  );
}

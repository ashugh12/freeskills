import type { Metadata } from "next";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { Resume } from "@/components/Resume";
import { builds } from "@/content/build";
import { repoGuides } from "@/content/repo-guides";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Build a project you can show",
  description: "Three projects to begin with: your first AI helper, an internship portfolio and your first customer. Each has a finished example, a time and a first step.",
  ...shareCard("build"),
  alternates: { canonical: `${site.url}/build/` },
};
const more = [
  { href: "/read-a-repo/", name: "Read any repo", line: "Paste a link. Your AI explains it from first principles, and finds a fix worth making", icon: "repo" },
  { href: "/colours/", name: "Pick your colours", line: "16 themes. Tap one and this whole website changes. Then copy it", icon: "arts" },
  { href: "/prompts/posts/", name: "What to post today", line: "Type your topic and get 23 first lines, sorted by what you want", icon: "media" },
  { href: "/prompts/production/", name: "Make your app ready for real users", line: "One prompt finds what is missing. Then repair it, one point at a time", icon: "security" },
  { href: "/prompts/", name: "Design and prompts", line: "Parts, movements and films that you can see, with code or a prompt to copy", icon: "frontend" },
  { href: "/roles/open-source/", name: "Contribute to open source", line: "Four lessons, from reading a big project to your first merged pull request", icon: "hackathon" },
  { href: "/repos/", name: "Repos, explained", line: `${Object.keys(repoGuides).length} guides: which file to open first, and one small thing to try`, icon: "repo" },
  { href: "/github/", name: "Find a repo", line: "Say a topic and get ten projects worth reading", icon: "software" },
  { href: "/roles/agent-harness-engineer/", name: "Build an AI agent", line: "For people who write Python. Four lessons with code that runs", icon: "harness-engineer" },
  { href: "/picks/ai-training/", name: "Build a task that trains AI", line: "Harbor, step by step, with a practice repo", icon: "ai-training" },
  { href: "/project/", name: "The foundation project", line: "One support agent that searches, acts and remembers", icon: "path" },
];

export default function BuildHome() {
  return (
    <div className="build-home wrap">
      <Trail to={[["Build", "/build/"]]} />
      <h1>Build something you can show</h1>
      <p className="lead">Pick one. Each has a finished example, an honest time and a first step for today.</p>
      <Resume className="resume button" />
      <ul className="build-three">{builds.map((b) => <li key={b.id}><Link href={`/build/${b.id}/`}><Picture slug={b.icon} /><strong>{b.name}</strong><span>{b.short}</span><small>{b.time}</small></Link></li>)}</ul>
      <h2>More to build</h2>
      <ul className="bt">{more.map((w) => <li key={w.href}><Link href={w.href}><Picture slug={w.icon} /><span><strong>{w.name}</strong><span>{w.line}</span></span></Link></li>)}</ul>
    </div>
  );
}

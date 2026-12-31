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
  { href: "/video/", name: "Make a short video", line: "A film with sound. Change the words and save it", icon: "advice" },
  { href: "/ux/", name: "UX library", line: "Buttons, forms, cards and whole page parts, with code, Figma and a prompt", icon: "frontend" },
  { href: "/motion/", name: "Motion library", line: "Moving words, backgrounds, page effects and film scenes", icon: "hackathon" },
  { href: "/prompts/", name: "Prompts you can see", line: "Effects and finished prompts with a moving picture. Change the words and copy", icon: "advice" },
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

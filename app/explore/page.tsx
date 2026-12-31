import type { Metadata } from "next";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { doors } from "@/content/explore";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Browse learning paths",
  description: "Learn a skill, use AI in your field, learn from open source or earn. Open one and see only that.",
  alternates: { canonical: `${site.url}/explore/` },
};

export default function Explore() {
  const all = [{ href: "/tech/", name: "Learn a tech skill", line: "One skill, step by step", icon: "frontend" }, { href: "/roles/everyday-ai/", name: "Start with AI, no coding", line: "Six short lessons", icon: "advice" }, ...doors.map((d) => ({ ...d, href: `/explore/${d.id}/` })), { href: "/build/", name: "Build a project", line: "Three clear ones to begin with", icon: "path" }, { href: "/prompts/", name: "Prompts you can see", line: "See the result, change the words, copy", icon: "advice" }, { href: "/ai-skills/", name: "Skills for your AI", line: "Download one, or copy a line", icon: "harness-engineer" }];
  return (
    <div className="choose wrap">
      <h1>Browse learning paths</h1>
      <p className="lead">Open one. You will see only that. <Link href="/learn/#q1">Not sure? Answer a few questions</Link></p>
      <ul className="bt">{all.map((w) => <li key={w.href}><Link href={w.href}><Picture slug={w.icon} /><span><strong>{w.name}</strong><span>{w.line}</span></span></Link></li>)}</ul>
    </div>
  );
}

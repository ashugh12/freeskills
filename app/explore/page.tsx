import type { Metadata } from "next";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { doors } from "@/content/explore";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Look around",
  description: "Learn a skill, use AI in your field, learn from open source or earn. Open one and see only that.",
  alternates: { canonical: `${site.url}/explore/` },
};

export default function Explore() {
  const all = [{ href: "/tech/", name: "Learn a tech skill", line: "One skill, step by step", icon: "frontend" }, { href: "/roles/everyday-ai/", name: "Start with AI", line: "Six short lessons, no coding", icon: "advice" }, { href: "/ai-skills/", name: "Give my AI a skill", line: "The skill library: download one or copy a line", icon: "harness-engineer" }, ...doors.map((d) => ({ ...d, href: `/explore/${d.id}/` }))];
  return (
    <div className="choose wrap">
      <h1>What are you here for?</h1>
      <p className="lead">Open one. You will see only that.</p>
      <ul className="bt">{all.map((w) => <li key={w.href}><Link href={w.href}><Picture slug={w.icon} /><span><strong>{w.name}</strong><span>{w.line}</span></span></Link></li>)}</ul>
    </div>
  );
}

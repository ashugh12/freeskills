import { fields } from "@/content/fields";
import { jobs } from "@/content/jobs";
import { modules } from "@/content";
import { repoGroups } from "@/content/repos";
import { isEngineering, tracks } from "@/content/tracks";

/** One link inside a door. `icon` is a name from components/Icon. */
export type Way = { href: string; name: string; line: string; icon: string };
export type Door = { id: string; name: string; line: string; icon: string; ask: string; ways: Way[] };
const roleIcons: Record<string, string> = { "rl-environment-engineer": "rl-engineer", "eval-engineer": "eval-engineer", "benchmark-engineer": "certificate", "agent-harness-engineer": "harness-engineer" };

/** Small pages behind "Look around". Nobody sees more than one door at a time. */
export const doors: Door[] = [
  { id: "field", name: "Use AI in my field", line: "Business, teaching, law, medicine or tech", icon: "humanities", ask: "What is your field?",
    ways: fields.map((f) => ({ href: `/fields/${f.id}/`, name: f.name, line: f.examples, icon: f.id === "tech" ? "software" : f.id })) },
  { id: "roles", name: "Become an AI engineer", line: "For people who code", icon: "ai", ask: "Which role sounds like you?",
    ways: tracks.filter((t) => isEngineering(t.slug)).map((t) => ({ href: `/roles/${t.slug}/`, name: t.title, line: t.job, icon: roleIcons[t.slug] ?? "ai" })) },
  { id: "read", name: "Learn from open source", line: "Read real code, then add to it", icon: "repo", ask: "How far do you want to go?",
    ways: [
      { href: "/foundations/", name: "Foundations", line: `${modules.length} modules, from a first neuron to agents`, icon: "path" },
      { href: "/repos/", name: "Repos, explained", line: `${repoGroups.reduce((n, g) => n + g.repos.length, 0)} open projects, in plain words`, icon: "repo" },
      { href: "/roles/open-source/", name: "Contribute", line: "Get your first pull request merged", icon: "hackathon" },
    ] },
  { id: "money", name: "Earn", line: "Jobs, platforms and your own product", icon: "role", ask: "How do you want to earn?",
    ways: [
      { href: "/jobs/", name: "Find a job", line: `${jobs.length} paid AI roles, and live searches for the rest`, icon: "role" },
      { href: "/earn/", name: "Sell something you made", line: "Six ways, step by step", icon: "business" },
      { href: "/platforms/", name: "Compare platforms", line: "What to know before you sign up", icon: "trust" },
    ] },
];

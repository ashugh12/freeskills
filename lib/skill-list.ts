import { branches } from "@/content/branches";
import { subjects } from "@/content/people/subjects";
import { picks } from "@/content/picks";
import { skills } from "@/content/skills";

/** Skills that do a job instead of teaching a subject. They are written by hand, in content/own-skills. */
export const ownSkills = ["read-a-repo"];
/** Everything that can be taken away as one text or installed in an AI app. */
export const slugs = [...picks.map((p) => p.id), ...skills.map((s) => s.slug), ...branches.map((b) => b.slug), "humanities", ...subjects.map((s) => `hu-${s.id}`)];

const human = "/fields/humanities/";
/** On a small card a line has to fit without being cut. */
const short: Record<string, string> = {
  "ai-training": "Practise the work that AI companies pay for.",
  "ai-system-design": "Design the system around the model.",
  "forward-deployed-engineer": "Make the product work for a real customer.",
  "accessibility": "Make websites and apps work for everybody.",
  "quant": "Use maths and code to understand markets.",
  "full-stack": "Take an idea to a working product.",
  "blockchain": "Shared records that nobody owns alone.",
  "chemical": "Turn raw materials into useful things.",
  "hu-psychology": "Why people think, feel and act as they do.",
  "hu-sociology": "How groups, money and rules shape a life.",
  "hu-philosophy": "Think clearly about the big questions.",
  "hu-history": "Find out what happened, and how sure you are.",
  "hu-languages": "How languages work, and how to learn one.",
  "hu-literature": "See how a text is made. Then make yours.",
  "hu-society": "Who decides, who pays, and what comes next.",
  "hu-arts": "Look, listen, then make something of yours.",
  "hu-teaching": "Help somebody understand, and check it.",
  "hu-culture": "How people live, seen from inside.",
  "hu-media": "Find what is true, check it and tell it."
};
/** The same list with names, for the library page. */
export const learn = [
  ...picks.map((p) => ({ id: p.id, name: p.name, line: p.card, group: "Picks", icon: p.id, href: `/picks/${p.id}/` })),
  ...skills.map((s) => ({ id: s.slug, name: s.name, line: s.line, group: "AI and software", icon: s.slug, href: `/tech/${s.slug}/` })),
  ...branches.map((b) => ({ id: b.slug, name: b.name, line: b.line, group: b.group, icon: b.slug, href: `/tech/${b.slug}/` })),
  { id: "humanities", name: "Humanities with AI", line: "All eleven subjects in one skill", group: "Humanities", icon: "humanities", href: human },
  ...subjects.map((s) => ({ id: `hu-${s.id}`, name: s.name, line: s.lead, group: "Humanities", icon: s.id, href: `${human}${s.id}/` })),
].map((x) => ({ ...x, line: short[x.id] ?? x.line }));

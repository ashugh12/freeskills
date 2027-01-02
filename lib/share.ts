import type { Metadata } from "next";
import { aiJobs } from "@/content/ai-jobs";
import { aiGroups } from "@/content/ai-skills";
import { branches } from "@/content/branches";
import { fields } from "@/content/fields";
import { packs } from "@/content/people/humanities";
import { subjects } from "@/content/people/subjects";
import { picks } from "@/content/picks";
import { basics } from "@/content/basics";
import { skills } from "@/content/skills";
import { site } from "@/lib/site";

/** The picture that X, WhatsApp and LinkedIn show for a link: one name, one short line. */
type Card = { name: string; line: string };
const first = (s: string) => s.split(/(?<=\.)\s/)[0].replace(/\.$/, "");
export const cards: Record<string, Card> = {
  home: { name: "Learn new skills", line: "Free. No login" },
  learn: { name: "What should you learn next?", line: "Four questions, one short plan" },
  skills: { name: "Pick one skill", line: "Then go step by step, for free" },
  connect: { name: "FreeSkills in your AI app", line: "Claude, Codex and Gemini" },
  "ai-skills": { name: "Skill library", line: "Free skills for your AI app" },
  ...Object.fromEntries(aiGroups.map((g) => [`ai-${g.id}`, { name: g.name, line: "AI skills. Free, one line to copy" }])),
  ...Object.fromEntries(aiJobs.map((j) => [`for-${j.id}`, { name: `AI skills: ${j.name.replace(/^I /, "I ")}`, line: "Free and checked. Then learn, build, earn" }])),
  basics: { name: "Interview basics", line: "Seven topics. 140 ideas in plain words" },
  ...Object.fromEntries(basics.map((b) => [`basics-${b.id}`, { name: b.full, line: "20 ideas, 20 questions, short answers" }])),
  build: { name: "Build something to show", line: "Three projects, step by step" },
  "build-first-ai-helper": { name: "Your first AI helper", line: "One hour. No code" },
  "build-internship-portfolio": { name: "An internship portfolio", line: "One project, one clear page" },
  "build-first-customer": { name: "Your first customer", line: "Six steps, from idea to payment" },
  video: { name: "Make a short video", line: "Watch it, change the words, save it" },
  "ux-laws": { name: "20 UX laws you can see", line: "With a mark for how well each is proven" },
  ux: { name: "UX library", line: "Parts for apps. Code, Figma, prompt" },
  motion: { name: "Motion library", line: "See it move, copy the code" },
  colours: { name: "Pick a colour", line: "The whole site changes. 16 themes to copy" },
  posts: { name: "What to post today", line: "23 ideas with your own words in them" },
  production: { name: "Ready for real users", line: "34 prompts. Each one says how to prove it" },
  prompts: { name: "Prompts you can see", line: "See it move, change the words, copy" },
  "read-a-repo": { name: "Read any repo", line: "Twenty minutes, from first principles" },
  github: { name: "Find a repo", line: "Say a word, get ten repos to learn from" },
  jobs: { name: "Paid work in AI", line: "Real roles, with the pay shown" },
  ...Object.fromEntries([...skills, ...branches].map((k) => [k.slug, { name: k.name, line: k.slug === "quant" ? "Maths and code for markets" : first(k.line) }])),
  ...Object.fromEntries(picks.map((p) => [`pick-${p.id}`, { name: p.name, line: p.kind === "hot" ? "Hot pick. A free map, step by step" : "Underdog skill. A free map" }])),
  ...Object.fromEntries(fields.map((f) => [`field-${f.id}`, { name: f.name, line: { humanities: "Study people and ideas with AI", business: "Test AI on everyday office work", tech: "Test AI on code and systems" }[f.id as string] ?? first(f.line) }])),
  ...Object.fromEntries(subjects.map((s) => [`hu-${s.id}`, { name: s.name, line: packs.find((p) => p.id === s.id)!.line }])),
};
/** Goes into the metadata of a page. Pages without a card of their own show the one for the home page. */
export const shareCard = (id: string): Pick<Metadata, "openGraph" | "twitter"> => {
  const c = cards[id], images = [{ url: `${site.url}/share/${id}.png`, width: 1200, height: 630, alt: `${c.name}. ${c.line}.` }];
  return { openGraph: { siteName: site.name, type: "website", images }, twitter: { card: "summary_large_image", creator: `@${site.maker.x}`, images } };
};

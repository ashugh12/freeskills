import type { Field } from "@/content/fields";
import { tracks } from "@/content/tracks";

export type Step = {
  id: string;
  title: string;
  /** Missing when the step happens away from the site. */
  href?: string;
  hint: string;
  /** What is inside, shown in the preview. */
  points: string[];
  action: string;
};
type Track = (typeof tracks)[number];
type Lesson = Track["lessons"][number];

const lesson = (l: Lesson): Step => ({ id: l.id, title: l.title, href: `/roles/${l.id}/`, hint: l.gist, points: l.lesson.map((p) => p.title), action: "Start this step" });
const project = (t: Track, href: string): Step => ({ id: `project/${t.slug}`, title: "Build your proof", href, hint: t.project.task, points: t.project.done, action: "See the project" });
const apply = (field: string): Step => ({
  id: "applied", title: "Apply", href: `/jobs/?field=${field}`, hint: "See real roles, then choose two platforms that accept you.",
  points: ["Check which roles fit your degree and country", "Read what to know about each platform", "Mark a platform as applied to finish this step"], action: "See the roles",
});

const earn: Step = { id: "earn/look", title: "Get paid for it", href: "/earn/", hint: "Turn what you built and learned into income.", points: ["Paid programmes with real dates", "Six ways to earn, and a first step for each", "A plan for your first paying customer"], action: "See the ways" };

export function fieldSteps(field: Field): Step[] {
  const trainer = tracks.find((t) => t.slug === "ai-trainer")!;
  const lessons = trainer.lessons.filter((l) => field.id === "tech" || l.slug !== "harbor-tasks");
  return [...lessons.map(lesson), project(trainer, "/roles/ai-trainer/#project"), apply(field.id)];
}

const onward: Step = { id: "everyday-ai/onward", title: "Take it to your field", href: "/explore/field/", hint: "Use the same skill where you already know more than the AI.", points: ["Tech, business, humanities, law or medicine", "Learn to test AI in your field", "See who pays for it"], action: "Choose your field" };

export const trackSteps = (t: Track): Step[] => [...t.lessons.map(lesson), project(t, "#project"), t.slug === "everyday-ai" ? onward : t.slug === "open-source" ? earn : apply(t.slug === "ai-trainer" ? "all" : "tech")];

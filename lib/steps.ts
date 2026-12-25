import type { Field } from "@/content/fields";
import { tracks } from "@/content/tracks";

export type Step = {
  id: string;
  title: string;
  href: string;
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

export function fieldSteps(field: Field): Step[] {
  const trainer = tracks.find((t) => t.slug === "ai-trainer")!;
  const lessons = trainer.lessons.filter((l) => field.id === "tech" || l.slug !== "harbor-tasks");
  return [...lessons.map(lesson), project(trainer, "/roles/ai-trainer/#project"), apply(field.id)];
}

export const trackSteps = (t: Track): Step[] => [...t.lessons.map(lesson), project(t, "#project"), apply(t.slug === "ai-trainer" ? "all" : "tech")];

import type { Field } from "@/content/fields";
import { tracks } from "@/content/tracks";

export type Step = { id: string; title: string; href: string; hint: string };
type Track = (typeof tracks)[number];

const apply = (field?: string): Step => ({ id: "applied", title: "Apply", href: field ? `/jobs/?field=${field}` : "/jobs/", hint: "See the roles and choose two platforms" });

export function fieldSteps(field: Field): Step[] {
  const trainer = tracks.find((t) => t.slug === "ai-trainer")!;
  const lessons = trainer.lessons.filter((l) => field.id === "tech" || l.slug !== "harbor-tasks");
  return [
    { id: `mission/${field.id}`, title: "Catch the mistake", href: "#mission", hint: "Two short rounds. Start here" },
    ...lessons.map((l) => ({ id: l.id, title: l.title, href: `/roles/${l.id}/`, hint: l.gist })),
    { id: "project/ai-trainer", title: "Build your proof", href: "/roles/ai-trainer/#project", hint: "A small test set from your own field" },
    apply(field.id),
  ];
}

export const trackSteps = (t: Track): Step[] => [
  ...t.lessons.map((l) => ({ id: l.id, title: l.title, href: `/roles/${l.id}/`, hint: l.gist })),
  { id: `project/${t.slug}`, title: "Build your proof", href: `#project`, hint: t.project.task },
  apply(t.slug === "ai-trainer" ? undefined : "tech"),
];

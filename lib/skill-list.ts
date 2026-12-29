import { branches } from "@/content/branches";
import { subjects } from "@/content/people/subjects";
import { picks } from "@/content/picks";
import { skills } from "@/content/skills";

/** Everything that can be taken away as one text or installed in an AI app. */
export const slugs = [...picks.map((p) => p.id), ...skills.map((s) => s.slug), ...branches.map((b) => b.slug), "humanities", ...subjects.map((s) => `hu-${s.id}`)];

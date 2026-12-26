import type { FieldId } from "@/content/jobs";
import data from "@/content/open-jobs.json";

/** One opening from a company's own job board. Filled in by scripts/read-openings.ts each time the site is published. */
export type Opening = { title: string; company: string; url: string; type: "full" | "intern"; field: FieldId; skills: string[]; place: string; more: number; india: boolean; remote: boolean; posted: string; pay?: string };
export const openings = data.jobs as Opening[];
/** The day the boards were read, or null in a copy that was never published. */
export const openingsRead = data.read as string | null;
export const fullTime = openings.filter((o) => o.type === "full"), interns = openings.filter((o) => o.type === "intern");

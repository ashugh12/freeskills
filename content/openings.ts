import type { FieldId } from "@/content/jobs";
import { mixed } from "@/lib/country";
import data from "@/content/open-jobs.json";

/** One opening from a company's own job board. Filled in by scripts/read-openings.ts each time the site is published. */
export type Opening = { title: string; company: string; url: string; type: "full" | "intern"; field: FieldId; skills: string[]; place: string; more: number; india: boolean; remote: boolean; posted: string; pay?: string };
/** What happened the last time each board was asked. A board that answers with an empty list is not the same as one that does not answer. */
export type Board = { id: string; name: string; state: "open" | "empty" | "failed"; /** The day of the list we still show, when the last try failed. */ kept?: string };
export const openings = data.jobs as Opening[];
/** The day the boards were read, or null in a copy that was never published. */
export const openingsRead = data.read as string | null;
export const boards = ((data as { boards?: unknown }).boards ?? []) as Board[];
export const fullTime = mixed(openings.filter((o) => o.type === "full")), interns = mixed(openings.filter((o) => o.type === "intern"));

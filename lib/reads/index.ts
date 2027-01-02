import { deeps } from "@/content/deep";
import { robotics, roboticsReads } from "@/content/robotics";
import type { Read } from "@/content/frontend/types";
import * as backend from "./backend";
import * as frontend from "./frontend";

type Library = { reads: Read[]; shelf: (slug: string) => string };
const others = Object.fromEntries(Object.entries(deeps).map(([slug, d]): [string, Library] => [slug, { reads: d.packs.flatMap((p) => p.reads), shelf: (s) => d.packs.find((p) => p.reads.some((r) => r.slug === s))!.name }]));
/** The skills that have reading cards, each with a page of its own. */
export const libraries: Record<string, Library> = { frontend, backend, ...others, robotics: { reads: roboticsReads, shelf: (s) => robotics.find((p) => p.reads.some((r) => r.slug === s))!.name } };

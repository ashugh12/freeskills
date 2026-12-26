import { joins } from "@/content/frontend/build";
import { allReads, packs } from "@/content/frontend/ideas";
import { kit } from "@/content/frontend/kit";
import type { Read } from "@/content/frontend/types";

/** Every reading card of the frontend skill, in order. */
export const reads: Read[] = [...allReads, ...kit, ...joins];
/** Where a card belongs, for its own page. */
export const shelf = (slug: string) => packs.find((p) => p.reads.some((r) => r.slug === slug))?.name ?? (slug.startsWith("join-") ? "Join it with something" : "Design kit");

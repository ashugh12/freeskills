import { joins } from "@/content/backend/build";
import { allReads, packs } from "@/content/backend/ideas";
import type { Read } from "@/content/frontend/types";

/** Every reading card of the backend skill, in order. */
export const reads: Read[] = [...allReads, ...joins];
/** Where a card belongs, for its own page. */
export const shelf = (slug: string) => packs.find((p) => p.reads.some((r) => r.slug === slug))?.name ?? "Join it with something";

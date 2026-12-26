import type { Read } from "@/content/frontend/types";
import * as backend from "./backend";
import * as frontend from "./frontend";

/** The skills that have reading cards, each with a page of its own. */
export const libraries: Record<string, { reads: Read[]; shelf: (slug: string) => string }> = { frontend, backend };

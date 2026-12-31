import type { Piece } from "@/content/ux/kit";
import { one } from "./one";
import { two } from "./two";

/** Common parts of apps, as whole prompts. The words and the pictures are ours. */
export const ideas: Piece[] = Object.entries({ ...one, ...two }).flatMap(([group, rows]) => rows.map(([id, name, line, use, does, html]) => ({ id, group, name, line, use, does, html })));
export const ideaOf = (id: string) => ideas.find((p) => p.id === id);

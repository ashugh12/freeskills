import { branches, stepId } from "@/content/branches";
import type { Tile } from "@/components/Branches";

export const branchTiles: Tile[] = branches.map((b) => ({ slug: b.slug, name: b.name, short: b.short, line: b.line, group: b.group, mix: b.mix.map(([slug]) => slug), ids: b.steps.map((s) => stepId(b, s)) }));

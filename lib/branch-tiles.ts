import type { Area, Tile } from "@/components/Branches";
import { branches, stepId } from "@/content/branches";
import { areas, skill, stageId, stages } from "@/content/skills";

/** Name, line and progress steps of a skill or a branch. */
export function tile(slug: string): Tile {
  const k = skill(slug), b = branches.find((x) => x.slug === slug);
  if (k) return { slug, name: k.name, line: k.line, ids: stages.map(([id]) => stageId(slug, id)) };
  return { slug, name: b!.name, line: b!.line, ids: b!.steps.map((s) => stepId(b!, s)) };
}
export const areaTiles: Area[] = areas.map((a) => ({ id: a.id, name: a.name, line: a.line, tiles: a.items.map(tile) }));
/** Only the first choice, for pages that link here. */
export const areaDoors = areas.map(({ id, name, line, items }) => ({ id, name, line, tiles: items.map((x) => ({ slug: x, name: tile(x).name })) }));

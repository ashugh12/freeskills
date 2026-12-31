import type { Item } from "@/components/Library";
import { aiGroups, command, pins } from "@/content/ai-skills";
import checked from "@/content/ai-skills-checked.json";
import { installLine, installName } from "@/lib/install";
import { learn } from "@/lib/skill-list";
import { site } from "@/lib/site";

export type Row = { files: number; scripts: number; warnings: number; path: string; zip?: number };
export const rows = checked.skills as Record<string, Row>, checkedOn = checked.on;
export const zipOf = (name: string) => (rows[name]?.zip ? `${site.basePath}/skills-by-others/${name}.zip` : undefined);
/** Every skill of the library, ours first. */
export const items: Item[] = [
  ...learn.map((x): Item => ({ id: x.id, kind: "learn", group: x.group, name: x.name, line: x.line, icon: x.icon, href: x.href, command: installLine(x.id), zip: `${site.basePath}/skills/${installName(x.id)}.zip` })),
  ...aiGroups.flatMap((g) => g.skills.map((k): Item => ({ id: k.name, kind: "work", group: g.name, name: k.title, line: k.card, icon: g.icon, href: `/ai-skills/${g.id}/#${k.name}`, command: command(k), by: pins[k.repo].by, zip: zipOf(k.name), scripts: rows[k.name].scripts, licence: pins[k.repo].licence, note: k.note }))),
];
export const itemOf = (id: string) => items.find((x) => x.id === id)!;

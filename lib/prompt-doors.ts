import { effects } from "@/content/effects";
import { makers } from "@/content/makers";
import { prompts } from "@/content/prompts";
import { ideas } from "@/content/ideas";
import { pieces } from "@/content/ux";
import { motions } from "@/content/ux/motion";
import { modules } from "@/lib/studio/scenes";

const count = (k: string) => effects.filter((e) => e.kind === k).length;
export const motionCount = motions.length + effects.length + modules.length;
/** The two libraries have rooms of their own. Each thing in them has code and a prompt. */
export const libraries = [
  { href: "/ux/", name: "UX library", line: `${pieces.length} parts for apps and websites. Code, Figma and a prompt for each.`, show: pieces.find((p) => p.id === "side-menu") ?? pieces[0] },
  { href: "/motion/", name: "Motion library", line: `${motionCount} ways to make a page or a film move. Code or a prompt for each.`, show: motions.find((p) => p.name === "Hills that drift")! },
];
/** The rooms of the library. Each has one kind of thing in it. */
export const promptDoors = [
  { id: "app", name: "App parts and screens", title: "App parts and screens", line: `${ideas.length} pieces, from a money field to a whole calendar.`, lead: "Find the one you mean. Put in your words, and copy one clear prompt.", film: "checklist" },
  { id: "video", name: "Video effects", title: "Video effects", line: `${count("video")} camera moves, cuts, titles and graphics.`, lead: "Each one is a short 3D film. Open it to get a whole prompt for that shot.", film: "dolly-zoom" },
  { id: "website", name: "Website effects", title: "Website effects", line: `${count("website")} ways to move words, cards and pictures on a page.`, lead: "Each one runs on a small page. Open it to get a whole prompt for that page.", film: "sticky-stack" },
  { id: "ready", name: "Finished prompts", title: "Finished prompts", line: `${prompts.length} whole pieces, from a teaser to a tips reel.`, lead: "Several effects that work together. Put in your words, and the picture shows them.", film: "assembly" },
  { id: "build", name: "Build your own", title: "Build your own prompt", line: `For ${makers.map((m) => m.name.toLowerCase().replace("website effects", "websites")).join(", ").replace(/, ([^,]*)$/, " and $1")}.`, lead: "Say what you need, choose a few exact words, and copy one clear prompt.", film: "checklist" },
] as const;
export const promptDoor = (id: string) => promptDoors.find((d) => d.id === id)!;

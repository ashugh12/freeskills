import { effects } from "@/content/effects";
import { makers } from "@/content/makers";
import { prompts } from "@/content/prompts";

const count = (k: string) => effects.filter((e) => e.kind === k).length;
/** The four rooms of the library. Each has one kind of thing in it. */
export const promptDoors = [
  { id: "video", name: "Video effects", title: "Video effects", line: `${count("video")} camera moves, cuts, titles and graphics.`, lead: "Each one is a short 3D film. Open it to get a whole prompt for that shot.", film: "dolly-zoom" },
  { id: "website", name: "Website effects", title: "Website effects", line: `${count("website")} ways to move words, cards and pictures on a page.`, lead: "Each one runs on a small page. Open it to get a whole prompt for that page.", film: "sticky-stack" },
  { id: "ready", name: "Finished prompts", title: "Finished prompts", line: `${prompts.length} whole pieces, from a teaser to a tips reel.`, lead: "Several effects that work together. Put in your words, and the picture shows them.", film: "assembly" },
  { id: "build", name: "Build your own", title: "Build your own prompt", line: `For ${makers.map((m) => m.name.toLowerCase().replace("website effects", "websites")).join(", ").replace(/, ([^,]*)$/, " and $1")}.`, lead: "Say what you need, choose a few exact words, and copy one clear prompt.", film: "checklist" },
] as const;
export const promptDoor = (id: string) => promptDoors.find((d) => d.id === id)!;

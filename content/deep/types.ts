import type { Pack } from "../frontend/types";
import type { cases, shelves, videos } from "../backend/tools";

/** A machine to break. Everything is words and numbers, so the page can hand it to the browser. */
export type Scene = {
  title: string;
  /** What the slider counts, such as "rows every second". */
  unit: string;
  /** Powers of ten at both ends of the slider, and where it starts, 0 to 100. */
  from: number; to: number; start: number;
  /** How much the bare machine can do. */
  base: number;
  /** Milliseconds when nobody waits. */
  calm: number;
  /** Places on the stage, in per cent. `me` is where the mascot works. `needs` shows a place only after that fix. */
  nodes: { id: string; name: string; icon: string; x: number; y: number; me?: true; needs?: string; read?: string }[];
  /** The way through, by node id. Places that are not there yet are skipped. */
  way: string[];
  /** Where the crowd waits when it is full, and which places get hot. */
  gate: string; hot: string[];
  /** What makes it stronger, in the order it helps. */
  boosts: { id: string; name: string; times: number; say: string }[];
  /** What goes wrong quietly, and what catches it. */
  bad: { name: string; share: number; at: string; catcher: string; fix: string; button: string; say: string };
  done: string; wait: string;
  rush: string; trouble: { name: string; say: string };
  calmly: string; win: string; note: string;
};
export type Role = { title: string; years: string; icon: string; line: string; skills: readonly string[]; proof: string; search: string };
export type Deep = {
  lead: string;
  ask: { ideas: string; tools: string; build: string };
  scene: Scene;
  teacher: { who: string; stack: string; project: string; stages: string[]; faults: string; safe: string };
  packs: Pack[];
  /** Reads that are drawn as a path, by address: who talks to whom. */
  patterns?: Record<string, string[]>;
  videos: typeof videos;
  shelves: typeof shelves;
  cases: typeof cases;
  make: { stack: string; blanks: [label: string, example: string][]; prove: string; watch: string };
  think: [string, string][];
  repos: { repo: string; name: string; why: string; read: string }[];
  roles: readonly Role[];
};

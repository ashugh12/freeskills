import type { videosOf } from "../deep/tools";
import type { Pack } from "../frontend/types";

/** One skill worth a look right now, as a short map. `hot`: many people want it. `underdog`: few people know it. */
export type Pick = {
  id: string; name: string; short: string; kind: "hot" | "underdog"; picked: string;
  /** The person, when the name is the work and not a job. */
  who?: string;
  /** A place to do the tasks, and one more thing to read here. */
  practice?: { title: string; text: string; command: string; url: string; skill?: { text: string; command: string }; more: [name: string, href: string] };
  /** Public videos only, each from its own maker's channel. */
  videos?: ReturnType<typeof videosOf>;
  /** One line for the card on the Learn page. */
  card: string;
  lead: string;
  /** Each fact names where it comes from. */
  why: [fact: string, source: string, url: string][];
  honest: [fact: string, source: string, url: string][];
  days: number;
  stages: Pack[];
  make: { title: string; text: string; steps: string[]; show: string };
  asks: string[]; titles: string[];
  /** The words for a live job search, and one sentence above the open jobs. */
  search: string; jobs: string;
  tutor: string;
};

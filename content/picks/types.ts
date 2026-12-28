import type { Pack } from "../frontend/types";

/** One skill worth a look right now, as a short map. `hot`: many people want it. `underdog`: few people know it. */
export type Pick = {
  id: string; name: string; short: string; kind: "hot" | "underdog"; picked: string;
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

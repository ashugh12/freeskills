import type { Scene } from "@/content/deep/types";

const GIVE_UP = 60;
/** What one machine manages. Each fix multiplies its strength, and one fix catches most of the wrong work. */
export function runScene(s: Scene, want: number, on: string[], trouble: boolean) {
  const cap = s.boosts.reduce((n, b) => n * (on.includes(b.id) ? b.times : 1), s.base), load = want / cap, done = Math.min(1, 1 / load), caught = on.includes(s.bad.fix);
  const share = Math.min(0.6, s.bad.share * (trouble ? 4 : 1));
  return { load, done, lost: 1 - done, caught, share, wrong: share * (caught ? 0.02 : 1), slow: s.calm * Math.min(GIVE_UP, 1 / Math.max(1 / GIVE_UP, 1 - Math.min(load, 1))) };
}

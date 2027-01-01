import { site } from "@/lib/site";

/** Visits are counted by GoatCounter, without cookies. It is told which page was opened, never who opened it. */
const code = "thefreeskills";
type Goat = { no_onload?: boolean; count?: (v: { path: string; event?: boolean; title?: string }) => void };
const goat = () => (window as unknown as { goatcounter?: Goat }).goatcounter;
/** Only the real site is counted, not a copy for testing. */
export const realSite = () => /(^|\.)thefreeskills\.com$/.test(location.hostname);
const waiting: Parameters<NonNullable<Goat["count"]>>[0][] = [];

/** Loads the counter once the page is ready, so that it never slows one down. */
export function startCounting() {
  if (goat() || !realSite()) return;
  (window as unknown as { goatcounter: Goat }).goatcounter = { no_onload: true };
  const s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js"; s.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
  s.onload = () => { for (const v of waiting.splice(0)) goat()?.count?.(v); };
  document.head.append(s);
}
const send = (v: (typeof waiting)[number]) => { const g = goat(); if (g?.count) g.count(v); else if (waiting.length < 20) waiting.push(v); };
/** The address without the folder of the old site, so that a page keeps its count on any domain. */
export const countPage = () => send({ path: location.pathname.replace(site.basePath, "") || "/", title: document.title });
/** Something a person did, such as finishing a step. */
export const countEvent = (name: string) => send({ path: name, title: name, event: true });

import { skills } from "../content/skills";
const hs = [...new Set([...skills.flatMap((k) => k.people.map((p) => p[1])), "zz_no_such_9981x"])];
for (const h of hs) for (const u of [`https://publish.twitter.com/oembed?url=https://twitter.com/${h}`, `https://unavatar.io/x/${h}?json&fallback=false`]) {
  try { const r = await fetch(u, { redirect: "follow", signal: AbortSignal.timeout(15000) }); console.log("X", h, r.status, (await r.text()).slice(0, 130).replace(/\s+/g, " ")); } catch (e) { console.log("X", h, (e as Error).name); }
}
for (const u of ["https://www.ycombinator.com/jobs/role/software-engineer", "https://news.ycombinator.com/submitted?id=whoishiring", "https://www.linkedin.com/jobs/search/?keywords=Frontend%20engineer"]) { const r = await fetch(u).catch(() => null); console.log("X", u, r?.status); }

// Opens every outside link and fails if a page is gone (404 or 410).
// Other errors are only printed, because many sites block automated visits.
import { modules } from "../content/index";
import { cards } from "../content/cards";
import { fields } from "../content/fields";
import { platforms } from "../content/platforms";
import { firstUrl, repoGroups, repoUrl } from "../content/repos";
import { tracks } from "../content/tracks/index";

const urls = [...new Set([
  ...modules.flatMap((m) => [...(m.watch ? [m.watch.url] : []), ...m.read.map((r) => r.url)]),
  ...tracks.flatMap((t) => [t.opportunity.example.url, ...t.lessons.flatMap((l) => l.read.map((r) => r.url))]),
  ...fields.flatMap((f) => f.resources.filter((r) => !r.internal).map((r) => r.url)),
  ...cards.filter((x) => x.href.startsWith("https:")).map((x) => x.href),
  ...platforms.flatMap((p) => [p.url, p.source]),
  ...repoGroups.flatMap((g) => g.repos.flatMap((r) => [repoUrl(r), firstUrl(r)])),
])];

const gone: string[] = [];
for (const url of urls) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { "user-agent": "FreeSkills link check" } });
    await response.body?.cancel();
    if (response.status === 404 || response.status === 410) gone.push(`${response.status} ${url}`);
    else if (!response.ok) console.log(`could not check (${response.status}): ${url}`);
  } catch (error) {
    console.log(`could not check (${(error as Error).name}): ${url}`);
  }
}
if (gone.length) { console.error(`Gone:\n${gone.join("\n")}`); process.exit(1); }
console.log(`${urls.length} links tested, none are gone`);

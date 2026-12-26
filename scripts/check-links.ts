// Opens every outside link and fails if a page is gone (404 or 410) or a YouTube video was removed.
// Other errors are only printed, because many sites block automated visits.
import { modules } from "../content/index";
import { branches } from "../content/branches";
import { skills } from "../content/skills";
import { aiTools, libs, repos, videos as frontVideos } from "../content/frontend/tools";
import { docs, give } from "../content/guide";
import { libraries } from "../lib/reads";
import { langs } from "../content/backend/build";
import * as back from "../content/backend/tools";
import { deeps } from "../content/deep";
import { cards } from "../content/cards";
import { fields } from "../content/fields";
import { platforms } from "../content/platforms";
import { firstUrl, repoGroups, repoUrl } from "../content/repos";
import { tracks } from "../content/tracks/index";

const named = new Map<string, string>([
  ...branches.flatMap((b) => b.steps.map((s): [string, string] => [s.url, `${b.slug}/${s.kind}: ${s.title}`])),
  ...skills.flatMap((k) => [...k.foundations, k.compete, ...k.certificates, ...k.letters, ...(k.jobs.more ?? [])].map((s): [string, string] => [s.url, `${k.slug}: ${s.title}`])),
  ...Object.entries(libraries).flatMap(([k, l]) => l.reads.flatMap((x) => (x.links ?? []).map(([t, u]): [string, string] => [u, `${k}/${x.slug}: ${t}`]))),
  ...back.libs.map((l): [string, string] => [l.url, `backend library: ${l.name}`]),
  ...back.shelves.flatMap((g) => g.tools.map(([n, , u]): [string, string] => [u, `backend tool: ${n}`])),
  ...back.aiTools.flatMap((g) => g.tools.map((t): [string, string] => [t.url, `backend AI tool: ${t.name}`])),
  ...back.repos.map((r): [string, string] => [`https://github.com/${r.repo}`, `backend repo: ${r.name}`]),
  ...back.talks.map((t): [string, string] => [t.url, `backend talk: ${t.name}`]),
  ...back.videos.flatMap((g) => g.list.map((v): [string, string] => [v.url, `backend video: ${v.title} | ${v.by}`])),
  ...Object.entries(deeps).flatMap(([k, d]): [string, string][] => [
    ...d.shelves.flatMap((g) => g.tools.map(([n, , u]): [string, string] => [u, `${k} tool: ${n}`])),
    ...d.repos.map((r): [string, string] => [`https://github.com/${r.repo}`, `${k} repo: ${r.name}`]),
    ...d.videos.flatMap((g) => g.list.map((v): [string, string] => [v.url, `${k} video: ${v.title} | ${v.by}`])),
  ]),
  ...langs.flatMap((l): [string, string][] => [[l.course[1], `backend course: ${l.course[0]} | ${l.course[2]}`], [l.docs[1], `backend guide: ${l.docs[0]}`]]),
  ...libs.map((l): [string, string] => [l.url, `frontend library: ${l.name}`]),
  ...aiTools.flatMap((g) => g.tools.map((t): [string, string] => [t.url, `frontend AI tool: ${t.name}`])),
  ...repos.map((r): [string, string] => [`https://github.com/${r.repo}`, `frontend repo: ${r.name}`]),
  ...skills.flatMap((k) => k.tools.map((t): [string, string] => [t.url, `${k.slug}: ${t.name}`])),
  ...Object.entries(docs).flatMap(([k, l]) => l.flatMap((d) => d.read.filter((r) => r[1] !== null).map(([t, u]): [string, string] => [u || d.home, `${k} docs, ${d.tool}: ${t}`]))),
  ...Object.entries(give).flatMap(([k, l]) => l.map((g): [string, string] => [`https://github.com/${g.repo}`, `${k} open source: ${g.name}`])),
  ["https://www.youtube.com/@1234jhanson", "CAND civil a"],
  ["https://www.youtube.com/playlist?list=PLRqDfxcafc23LXwtDTxdXdjBHVeoZrXkS", "CAND civil b"],
  ["https://www.youtube.com/@structurefree", "CAND civil c"],
  ["https://www.youtube.com/@BrendanHasty", "CAND civil d"],
  ["https://www.youtube.com/@AFMath", "CAND civil e"],
  ["https://bridgedesigner.org/", "CAND civil f"],
  ["https://www.youtube.com/playlist?list=PLWv9VM947MKi_7yJ0_FCfzTBXpQU-Qd3K", "CAND electrical a"],
  ["https://www.youtube.com/playlist?list=PLSsvzgD_OVJYjRIkm-QTWaCxuZTrBDIzw", "CAND electrical b"],
  ["https://www.youtube.com/playlist?list=PLUMWjy5jgHK1NC52DXXrriwihVrYZKqjk", "CAND electrical c"],
  ["https://www.youtube.com/@bigbadtech", "CAND electrical d"],
  ["https://www.youtube.com/@LessonsInElectricalMachines", "CAND electrical e"],
  ["https://www.pandapower.org/", "CAND electrical f"],
  ["https://www.youtube.com/playlist?list=PLA62087102CC93765", "CAND chemical a"],
  ["https://www.youtube.com/playlist?list=PL8dPuuaLjXtO4A_tL6DLZRotxEb114cMR", "CAND chemical b"],
  ["https://www.youtube.com/@USCSB", "CAND chemical c"],
  ["https://www.csb.gov/investigations/completed-investigations/", "CAND chemical d"],
  ["https://www.youtube.com/playlist?list=PLMrJAkhIeNNR20Mz-VpzgfQs5zrYi085m", "CAND chemical e"],
  ["https://learncheme.com/quiz-yourself/self-study-modules/", "CAND chemical f"],
  ["https://www.youtube.com/@StanfordUnderstandEnergy", "CAND energy a"],
  ["https://www.youtube.com/playlist?list=PLUl4u3cNGP61QTw9VEOMDpuYZH3a5w2yB", "CAND energy b"],
  ["https://ocw.tudelft.nl/courses/solar-energy/", "CAND energy c"],
  ["https://solardecathlonindia.in/", "CAND energy d"],
  ["https://understand-energy.stanford.edu/", "CAND energy e"],
  ["https://www.youtube.com/playlist?list=PLUl4u3cNGP62esZEwffjMAsEMW_YArxYC", "CAND mechanical a"],
  ["https://www.youtube.com/@LesicsEnglish", "CAND mechanical b"],
  ["https://www.youtube.com/playlist?list=PLUl4u3cNGP63cUdAG3v311Vl72ozOiK25", "CAND aerospace a"],
  ["https://www.youtube.com/playlist?list=PL35721A60B7B57386", "CAND aerospace b"],
  ["https://www.youtube.com/@ScottManley", "CAND aerospace c"],
  ["https://www.youtube.com/playlist?list=PLUl4u3cNGP63LmSVIVzy584-ZbjbJ-Y63", "CAND biotech a"],
  ["https://www.youtube.com/playlist?list=PL3EED4C1D684D3ADF", "CAND biotech b"],
  ["https://www.youtube.com/playlist?list=PLggLP4f-rq02vX0OQQ5vrCxbJrzamYDfx", "CAND robotics a"],
  ["https://www.youtube.com/playlist?list=PLunhqkrRNRhYAffV8JDiFOatQXuU-NnxT", "CAND robotics b"],
  ["https://www.youtube.com/playlist?list=PL7qUW0KPfsIIOPOKL84wK_Qj9N7gvJX6v", "CAND electronics a"],
  ["https://www.youtube.com/playlist?list=PLowKtXNTBypGqImE405J2565dvjafglHU", "CAND electronics b"],
  ["https://www.youtube.com/playlist?list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU", "CAND ai a"],
  ["https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF", "CAND ai b"],
  ["https://www.youtube.com/playlist?list=PLUl4u3cNGP63EdVPNLG3ToM6LaEUuStEY", "CAND software a"],
  ["https://www.youtube.com/playlist?list=PL8dPuuaLjXtNlUrzyH5r6jN9ulIgZBpdo", "CAND software b"],
  ["https://www.youtube.com/playlist?list=PL2_aWCzGMAwI3W_JlcBbtYTwiQSsOTa6P", "CAND software c"],
  ["https://www.youtube.com/playlist?list=PLUl4u3cNGP63UUkfL0onkxF6MYgVa04Fn", "CAND blockchain a"],
  ["https://www.youtube.com/watch?v=bBC-nXj3Ng4", "CAND blockchain b"],
  ...frontVideos.flatMap((g) => g.list.map((v): [string, string] => [v.url, `frontend video: ${v.title} | ${v.by}`])),
]);
const urls = [...new Set([
  ...named.keys(),
  ...modules.flatMap((m) => [...(m.watch ? [m.watch.url] : []), ...m.read.map((r) => r.url)]),
  ...tracks.flatMap((t) => [t.opportunity.example.url, ...t.lessons.flatMap((l) => l.read.map((r) => r.url))]),
  ...fields.flatMap((f) => f.resources.filter((r) => !r.internal).map((r) => r.url)),
  ...cards.filter((x) => x.href.startsWith("https:")).map((x) => x.href),
  ...platforms.flatMap((p) => [p.url, p.source]),
  ...repoGroups.flatMap((g) => g.repos.flatMap((r) => [repoUrl(r), firstUrl(r)])),
])];
const video = (url: string) => /youtube\.com\/(watch|playlist)|youtu\.be\//.test(url);

const gone: string[] = [], unsure: string[] = [], titles: string[] = [];
async function test(url: string) {
  try {
    // YouTube shows a normal page for a removed video, but its oEmbed service answers with an error.
    const ask = video(url) ? `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}` : url;
    const response = await fetch(ask, { signal: AbortSignal.timeout(25000), headers: { "user-agent": "Mozilla/5.0 (compatible; FreeSkills link check)" } });
    const body = response.ok ? await response.text() : "";
    if (response.status === 404 || response.status === 410 || (video(url) && response.status === 400)) gone.push(`${response.status} ${named.get(url) ?? ""} ${url}`);
    else if (!response.ok) unsure.push(`${response.status} ${named.get(url) ?? ""} ${url}`);
    else if (video(url)) { const v = JSON.parse(body) as { title: string; author_name: string }; titles.push(`${named.get(url) ?? url} => ${v.title} | ${v.author_name}`); }
    else if (named.has(url)) titles.push(`${named.get(url)} => ${(/<title[^>]*>([^<]*)/i.exec(body)?.[1] ?? "no title").trim().slice(0, 110)}`);
  } catch (error) { unsure.push(`${(error as Error).name} ${named.get(url) ?? ""} ${url}`); }
}
/** X shows a page for any name, but its embed service says 404 when an account does not exist. */
async function account(handle: string) {
  try {
    const r = await fetch(`https://publish.twitter.com/oembed?url=https://twitter.com/${handle}`, { signal: AbortSignal.timeout(15000) });
    if (r.status === 404) gone.push(`404 X account @${handle}`); else if (!r.ok) unsure.push(`${r.status} X account @${handle}`);
  } catch (error) { unsure.push(`${(error as Error).name} X account @${handle}`); }
}
await Promise.all([...new Set(skills.flatMap((k) => k.people.map(([, handle]) => handle)))].map(account));
const queue = [...urls];
await Promise.all(Array.from({ length: 8 }, async () => { for (let u = queue.shift(); u; u = queue.shift()) await test(u); }));

console.log(`Titles found\n${titles.sort().join("\n")}`);
if (unsure.length) console.log(`\nCould not check\n${unsure.sort().join("\n")}`);
if (gone.length) { console.error(`\nGone\n${gone.sort().join("\n")}`); process.exitCode = 1; }
else
console.log(`\n${urls.length} links tested, none are gone`);

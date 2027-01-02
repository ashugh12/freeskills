/** Reads open roles from the public job boards that companies run themselves (Greenhouse, Lever and Ashby) and writes content/open-jobs.json.
 *  Usage: read-openings.ts [old file]. If one board does not answer, its jobs from the old file stay for a week. If too little can be read, the whole old file is kept, so the page never goes empty. */
import { countriesOf } from "../lib/country";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import type { Board, Opening } from "../content/openings";

export const boards: Record<"greenhouse" | "lever" | "ashby", string> = {
  greenhouse: "stripe:Stripe databricks:Databricks anthropic:Anthropic figma:Figma cloudflare:Cloudflare coinbase:Coinbase discord:Discord airbnb:Airbnb datadog:Datadog mongodb:MongoDB gitlab:GitLab postman:Postman phonepe:PhonePe groww:Groww inmobi:InMobi rubrik:Rubrik elastic:Elastic twilio:Twilio pinterest:Pinterest reddit:Reddit dropbox:Dropbox asana:Asana robinhood:Robinhood brex:Brex scaleai:Scale_AI instacart:Instacart lyft:Lyft okta:Okta samsara:Samsara verkada:Verkada duolingo:Duolingo hubspotjobs:HubSpot squarespace:Squarespace sofi:SoFi affirm:Affirm gusto:Gusto toast:Toast roblox:Roblox epicgames:Epic_Games spacex:SpaceX waymo:Waymo nuro:Nuro zscaler:Zscaler purestorage:Pure_Storage newrelic:New_Relic druva:Druva thoughtspot:ThoughtSpot razorpaysoftwareprivatelimited:Razorpay slice:slice tekion:Tekion hackerrank:HackerRank gleanwork:Glean togetherai:Together_AI xai:xAI deepmind:Google_DeepMind ginkgobioworks:Ginkgo_Bioworks recursionpharmaceuticals:Recursion janestreet:Jane_Street imc:IMC_Trading akunacapital:Akuna_Capital drweng:DRW flowtraders:Flow_Traders towerresearchcapital:Tower_Research wikimedia:Wikimedia_Foundation khanacademy:Khan_Academy coursera:Coursera udemy:Udemy flatironhealth:Flatiron_Health oscar:Oscar_Health omadahealth:Omada_Health zocdoc:Zocdoc tempus:Tempus_AI rocketlab:Rocket_Lab relativity:Relativity_Space astranis:Astranis andurilindustries:Anduril formlabs:Formlabs agilityrobotics:Agility_Robotics commure:Commure cerebral:Cerebral neuralink:Neuralink intercom:Intercom canonical:Canonical grafanalabs:Grafana_Labs cockroachlabs:Cockroach_Labs starburst:Starburst fivetran:Fivetran dbtlabsinc:dbt_Labs hightouch:Hightouch vercel:Vercel netlify:Netlify chainguard:Chainguard wizinc:Wiz abnormalsecurity:Abnormal_AI cribl:Cribl ripple:Ripple consensys:Consensys alchemy:Alchemy fireblocks:Fireblocks chainlink:Chainlink_Labs",
  lever: "cred:CRED meesho:Meesho paytm:Paytm spotify:Spotify palantir:Palantir plaid:Plaid mistral:Mistral_AI veeva:Veeva whoop:WHOOP shieldai:Shield_AI zoox:Zoox upstox:Upstox fampay:FamPay smallcase:smallcase dreamsports:Dream_Sports mindtickle:MindTickle nium:Nium jumpcloud:JumpCloud binance:Binance matchgroup:Match_Group wealthfront:Wealthfront outreach:Outreach kraken:Kraken anchorage:Anchorage_Digital zerohash:Zero_Hash immutable:Immutable",
  ashby: "openai:OpenAI ramp:Ramp notion:Notion linear:Linear supabase:Supabase cursor:Cursor perplexity:Perplexity cohere:Cohere elevenlabs:ElevenLabs langchain:LangChain modal:Modal replit:Replit sarvam:Sarvam_AI atlan:Atlan harvey:Harvey decagon:Decagon sierra:Sierra suno:Suno deel:Deel legora:Legora lovable:Lovable n8n:n8n posthog:PostHog clay:Clay baseten:Baseten mercor:Mercor turing:Turing physicalintelligence:Physical_Intelligence skild-ai:Skild_AI figure:Figure 1x:1X base-power:Base_Power crusoe:Crusoe redwood-materials:Redwood_Materials benchling:Benchling chai-discovery:Chai_Discovery alan:Alan ambiencehealthcare:Ambience_Healthcare abridge:Abridge openevidence:OpenEvidence speak:Speak",
};
type Raw = { title: string; url: string; place: string; posted?: string | number; kind?: string; remote?: boolean; pay?: string };
type Any = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

const ask = async (url: string): Promise<Any | null> => { for (let i = 0; i < 2; i++) { const r = await fetch(url, { signal: AbortSignal.timeout(25000), headers: { "user-agent": "FreeSkills job reader (https://github.com/ashugh12/freeskills)" } }).catch(() => null); if (r?.ok) return (await r.json()) as Any; if (r?.status === 404) return null; } return null; };
/** null means that the board did not answer. An empty list means that it answered, and nothing is open. */
export type Reader = Record<keyof typeof boards, (slug: string) => Promise<Raw[] | null>>;
const read: Reader = {
  greenhouse: async (s) => (await ask(`https://boards-api.greenhouse.io/v1/boards/${s}/jobs`))?.jobs?.map((j: Any) => ({ title: j.title, url: j.absolute_url, place: j.location?.name ?? "", posted: j.first_published ?? j.updated_at })) ?? null,
  lever: async (s) => { const d = await ask(`https://api.lever.co/v0/postings/${s}?mode=json`); return Array.isArray(d) ? d.map((j: Any) => ({ title: j.text, url: j.hostedUrl, place: j.categories?.location ?? "", posted: j.createdAt, kind: j.categories?.commitment, remote: j.workplaceType === "remote" })) : null; },
  ashby: async (s) => (await ask(`https://api.ashbyhq.com/posting-api/job-board/${s}?includeCompensation=true`))?.jobs?.filter((j: Any) => j.isListed !== false).map((j: Any) => ({ title: j.title, url: j.jobUrl, place: j.location ?? "", posted: j.publishedAt, kind: j.employmentType, remote: j.workplaceType === "Remote", pay: j.compensation?.scrapeableCompensationSalarySummary ?? undefined })) ?? null,
};

const INTERN = /\b(intern|interns|internship|co-?op|apprentice(ship)?|working student|werkstudent|trainee)\b/i;
const SENIOR = /\b(senior|snr|sr|staff|principal|lead|director|head|vp|vice president|chief|president|distinguished|fellow|architect|partner|expert|(engineering|general|area|regional|group) manager|manager of|manager,? (engineering|software)|(zonal|national|country|group product) manager|supervisor|iii|iv|v)\b/i;
const OTHER = /\b(contract|contractor|temporary|temp|part[- ]time|freelance|seasonal|fixed[- ]term|talent (pool|community|network)|general (application|interest)|future (opportunities|openings))\b/i;
const PLAIN = /^[\x20-\x7E\u00C0-\u017F\u2013\u2014\u2019]+$/;
const INDIA = /\b(india|bengaluru|bangalore|hyderabad|mumbai|pune|gurgaon|gurugram|delhi|noida|chennai|kolkata|indore|ahmedabad)\b/i;
const fieldOf = (t: string): Opening["field"] =>
  /\b(legal|counsel|attorney|lawyer|paralegal|compliance|privacy|regulatory|public policy|policy)\b/i.test(t) && !/engineer/i.test(t) ? "law"
  : /\b(clinical|nurse|physician|medical|patient|pharmac\w*|therapist|care (navigator|coordinator)|health coach)\b/i.test(t) && !/(software|data|machine learning|platform) engineer|developer/i.test(t) ? "medicine"
  : /\b(engineer\w*|developer|software|data|machine learning|ml|ai research\w*|research (scientist|engineer|intern)|scientist|security|devops|sre|reliability|firmware|hardware|embedded|robot\w*|quant\w*|programmer|it support|technician|analytics|infrastructure|cloud|qa|trader|civil|mechatronics|composites?|cyber ?security|mechanical|electrical|manufacturing|avionics|propulsion|biolog\w*|chem\w*)\b/i.test(t) ? "tech"
  : /\b(teacher|teaching|writer|editor\w*|content|curriculum|translat\w*|linguist\w*|language|learning designer|education\w*|communications|journalis\w*|video|illustrat\w*|designer|design|creative|community|localization)\b/i.test(t) ? "humanities" : "business";
const skillMap: [string, RegExp][] = [
  ["ai-training", /\b(ai (trainer|tutor|evaluator)|annotat\w*|data label\w*|labell?ing|rlhf|human data|(rl|reinforcement learning) environments?|benchmark\w*|evals?)\b/i], ["forward-deployed-engineer", /\b(forward[- ]deployed|deployment (engineer|strategist)|(solutions?|implementation|integration|customer|field|support) engineer|applied ai (engineer|architect))\b/i], ["accessibility", /\b(accessib\w*|a11y)\b/i],
  ["frontend", /\b(front[- ]?end|ui engineer|web (engineer|developer)|react)\b/i], ["backend", /\b(back[- ]?end|api engineer|distributed systems)\b/i], ["full-stack", /\bfull[- ]?stack\b/i], ["cloud", /\b(devops|sre|site reliability|cloud|platform engineer|infrastructure engineer|kubernetes)\b/i],
  ["data-engineer", /\b(data engineer\w*|analytics engineer|data platform|data infrastructure|data analyst|business intelligence)\b/i], ["security", /\b(cyber ?security|security|penetration|threat|soc analyst)\b/i], ["ai", /\b(machine learning|ml|ai research\w*|research scientist|applied scientist|data scien(ce|tist)|deep learning|computer vision|nlp)\b/i], ["agentic-engineer", /\b(agent\w*|forward deployed|applied ai|ai engineer)\b/i], ["ai-inference", /\b(inference|model performance|gpu kernel)\b/i], ["ai-infra", /\b(ml infrastructure|training infrastructure|gpu|hpc)\b/i], ["rl-engineer", /\b(reinforcement|rl|post-?training)\b/i], ["eval-engineer", /\b(evals?|evaluation)\b/i],
  ["quant", /\b(quant\w*|trader|trading)\b/i], ["embedded", /\b(embedded|firmware)\b/i], ["electronics", /\b(hardware|asic|fpga|rtl|silicon|pcb|electronics)\b/i], ["electrical", /\b(electrical|power (systems|electronics))\b/i], ["civil", /\b(civil|structural|geotechnical|construction)\b/i], ["mechanical", /\b(mechanical|mechatronics|thermal|manufacturing|cad)\b/i], ["robotics", /\b(robot\w*|autonomy|controls|perception|slam)\b/i], ["aerospace", /\b(aerospace|avionics|propulsion|flight|spacecraft|satellite)\b/i], ["biotech", /\b(biolog\w*|bioinformatic\w*|genom\w*|protein)\b/i], ["chemical", /\b(chemi\w*|process engineer)\b/i], ["energy", /\b(energy|battery|solar|grid)\b/i], ["blockchain", /\b(blockchain|smart contract|solidity|web3|crypto\w*)\b/i], ["software", /\bsoftware (engineer|developer)|\b(sde|programmer|mobile|ios|android)\b/i],
];
const tidy = (s: string) => s.replace(/\s*[\u2013\u2014]\s*/g, ", ").replace(/\s+/g, " ").trim();

type File = { read: string | null; jobs: Opening[]; boards?: Board[] };
/** A list that is older than this is not shown any more, even if the board stays silent. */
const WEEK = 7 * 864e5;
export async function build(all: [kind: keyof typeof boards, slug: string, name: string][], read: Reader, old: File | null, now = Date.now()): Promise<File> {
  const made = new Map<string, Opening & { stamp: number }>(), day = new Date(now).toISOString().slice(0, 10), report: Board[] = [];
  for (let i = 0; i < all.length; i += 10) await Promise.all(all.slice(i, i + 10).map(async ([b, slug, name]) => {
    const list = await read[b](slug).catch(() => null), company = name.replace(/_/g, " "), id = `${b}/${slug}`;
    if (!list) {
      const last = old?.boards?.find((x) => x.id === id), from = last?.state === "failed" ? last.kept : last?.state === "open" || !old?.boards ? old?.read : null;
      const mine = from && now - Date.parse(from) <= WEEK ? old!.jobs.filter((j) => j.company === company) : [];
      for (const j of mine) made.set(`${company}|${j.title.toLowerCase()}`, { ...j, stamp: j.posted ? Date.parse(j.posted) : 0 });
      report.push({ id, name: company, state: "failed", ...(mine.length ? { kept: from! } : {}) }); return;
    }
    report.push({ id, name: company, state: list.length ? "open" : "empty" });
    for (const r of list) {
      if (!r.title || !r.url?.startsWith("https://") || !PLAIN.test(r.title) || r.title.length > 110) continue;
      const intern = /^intern/i.test(r.kind ?? "") || INTERN.test(r.title), title = tidy(r.title);
      if (OTHER.test(title) || (!intern && /^(manager|mgr)\b,/i.test(title)) || (!intern && (SENIOR.test(title) || /part|contract|temp|fixed/i.test(r.kind ?? "")))) continue;
      const place = (tidy(r.place).length > 60 ? tidy(r.place).slice(0, 60).replace(/[,;|]?[^,;|]*$/, "") : tidy(r.place)), key = `${company}|${title.toLowerCase()}`, stamp = r.posted ? new Date(r.posted).getTime() : 0, india = INDIA.test(r.place), had = made.get(key);
      if (had) { had.more++; if (india && !had.india) Object.assign(had, { india, place, url: r.url }); had.stamp = Math.max(had.stamp, stamp || 0); continue; }
      const field = fieldOf(title);
      made.set(key, { title, company, url: r.url, type: intern ? "intern" : "full", field, skills: field === "tech" ? skillMap.filter(([, x]) => x.test(title)).map(([k]) => k).slice(0, 4) : [], place, more: 0, india, remote: r.remote || /\bremote\b/i.test(r.place), posted: "", stamp: stamp || 0, ...(r.pay ? { pay: tidy(r.pay).slice(0, 48) } : {}) });
    }
  }));
  // India, the UK and Canada are read first, or the many US roles would leave them no room. Then the newest. A few from each company, so that no company fills the page.
  const few = (j: Opening) => countriesOf(j.place).some((c) => c === "uk" || c === "canada"), first = (j: Opening) => +(j.india || few(j));
  const count = new Map<string, number>(), full = new Map<string, number>(), limit = { full: 6, intern: 14 }, total = { full: 560, intern: 360 }, share: Record<string, number> = { "full|business": 190, "intern|business": 110 };
  const jobs = [...made.values()].filter((j) => j.stamp > now - 200 * 864e5 || !j.stamp).sort((a, b) => first(b) - first(a) || b.stamp - a.stamp).filter((j) => {
    const k = `${j.company}|${j.type}|${j.india}|${few(j)}|${j.field === "business"}`, n = count.get(k) ?? 0, t = full.get(j.type) ?? 0, f = `${j.type}|${j.field}`, u = full.get(f) ?? 0;
    if (n >= limit[j.type] * (j.india ? 2 : 1) || t >= total[j.type] || u >= (share[f] ?? 999)) return false; full.set(f, u + 1); count.set(k, n + 1); full.set(j.type, t + 1); return true;
  }).sort((a, b) => b.stamp - a.stamp).map(({ stamp, ...j }): Opening => ({ ...j, posted: stamp ? new Date(stamp).toISOString().slice(0, 10) : "" }));
  return { read: day, jobs, boards: report.sort((a, b) => a.name.localeCompare(b.name)) };
}

async function main() {
  const all = (Object.keys(boards) as (keyof typeof boards)[]).flatMap((b) => boards[b].split(" ").map((x) => [b, ...x.split(":")] as [keyof typeof boards, string, string]));
  const path = process.argv[2], old: File | null = path && existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : null, made = await build(all, read, old), { jobs } = made, by = (s: Board["state"]) => made.boards!.filter((b) => b.state === s);
  const n = (t: string) => jobs.filter((j) => j.type === t).length;
  console.log(`${by("open").length + by("empty").length} of ${all.length} boards answered. Full time ${n("full")}, internships ${n("intern")}, India ${jobs.filter((j) => j.india).length}, remote ${jobs.filter((j) => j.remote).length}`);
  console.log(`Fields: ${["tech", "business", "humanities", "law", "medicine"].map((f) => `${f} ${jobs.filter((j) => j.field === f).length}`).join(", ")}`);
  console.log(`Nothing open: ${by("empty").map((b) => b.id).join(" ")}\nNo answer: ${by("failed").map((b) => b.id + (b.kept ? ` (list of ${b.kept})` : "")).join(" ")}`);
  if (n("full") < 100 || n("intern") < 10) {
    if (old) { writeFileSync("content/open-jobs.json", JSON.stringify(old)); console.log("Too few. The last good list is used again, with its own date."); return; }
    console.error("Too few roles, and there is no older list."); process.exit(1);
  }
  writeFileSync("content/open-jobs.json", JSON.stringify(made));
  if (process.env.SHOW) for (const t of ["intern", "full"] as const) console.log(jobs.filter((j) => j.type === t).filter((_, i) => i % (t === "full" ? 14 : 8) === 0).slice(0, 45).map((j) => `${t} | ${j.field} | ${j.skills.join(",")} | ${j.title} | ${j.company} | ${j.place} +${j.more} | ${j.posted} | ${j.pay ?? ""}`).join("\n"));
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) main();

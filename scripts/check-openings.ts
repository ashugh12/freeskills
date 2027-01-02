/** Tests the job reader without the network: an open board, an empty one, and one that does not answer. */
import { build, type Reader } from "./read-openings";
import { hits, readLooking, toSearch } from "../lib/job-filter";
import { countriesOf, mixed } from "../lib/country";
import { pack, unpack } from "../lib/openings-file";

const now = Date.parse("2027-01-10T12:00:00Z"), bad: string[] = [], must = (ok: boolean, what: string) => { if (!ok) bad.push(what); };
const job = (title: string, place = "Bengaluru, India") => ({ title, url: `https://example.com/${title}`, place, posted: now - 864e5 });
const reader = (b: "list" | "empty" | "silent"): Reader => { const f = async (s: string) => (s === "a" ? [job("Data Analyst"), job("Design Intern", "Remote")] : b === "silent" ? null : b === "empty" ? [] : [job("Editor")]); return { greenhouse: f, lever: f, ashby: f }; };
const all = [["greenhouse", "a", "Alpha"], ["lever", "b", "Beta_Two"]] as ["greenhouse" | "lever", string, string][];
async function main() {
  const first = await build(all, reader("list"), null, now), empty = await build(all, reader("empty"), first, now + 864e5), silent = await build(all, reader("silent"), first, now + 864e5), again = await build(all, reader("silent"), silent, now + 2 * 864e5), late = await build(all, reader("silent"), again, now + 9 * 864e5);
  const of = (f: typeof first) => f.jobs.filter((j) => j.company === "Beta Two").length, state = (f: typeof first) => f.boards!.find((b) => b.name === "Beta Two")!;
  must(first.jobs.length === 3 && of(first) === 1, "an open board is read");
  must(of(empty) === 0 && state(empty).state === "empty", "a board that answers with nothing loses its jobs");
  must(of(silent) === 1 && state(silent).state === "failed" && state(silent).kept === first.read, "a board that does not answer keeps its last list, with its date");
  must(of(again) === 1 && state(again).kept === first.read, "the date stays the one of the last real answer");
  must(of(late) === 0 && !state(late).kept, "after a week the old list is gone");
  must(JSON.stringify(unpack(JSON.parse(JSON.stringify(pack("full", first.jobs.filter((j) => j.type === "full")))))) === JSON.stringify(first.jobs.filter((j) => j.type === "full")), "the small file holds the same jobs");
  const ok = { field: [{ id: "tech", name: "Tech" }], skill: [{ id: "ai", name: "AI", field: "tech" }], where: [{ id: "india", name: "India" }] };
  must(hits("Designer Example Bangalore", "design bengaluru") && hits("Intern Gurugram", "gurgaon internship") && !hits("Nurse London", "bengaluru"), "words match in any order, with old and new city names");
  must(toSearch(readLooking("?q=design%20&field=tech&skill=ai&where=mars&note=secret&platform=x", ok)) === "?q=design&field=tech&skill=ai", "an address keeps only what is known");
  must(readLooking("?skill=ai", ok).skill === "", "a skill needs its field");
  for (const [place, want] of [["Foster City, CA", "us"], ["Toronto, ON, CA", "canada"], ["Vancouver, BC", "canada"], ["Vancouver, WA", "us"], ["Bengaluru, IN", "india"], ["Gary, IN", "us"], ["Berlin, DE", ""], ["Tel Aviv, IL", ""], ["London, England, UK", "uk"], ["London - UK2", "uk"], ["London office", "uk"], ["Sydney, New South Wales", ""], ["Mexico City, Mexico", ""], ["Paris, France", ""], ["In-Office", ""], ["Remote - USA", "us"], ["Remote, US", "us"], ["Join us in Madrid", ""], ["UNITED STATES - Remote, EMEA - Remote, CANADA - Remote", "us,canada"], ["San Francisco, CA | London, UK", "us,uk"], ["Washington, D.C.", "us"], ["California - LA", "us"], ["hyderabad", "india"], ["Mohali, IND", "india"], ["Toronto, CAN", "canada"], ["Dublin, Ireland", ""], ["North America", ""], ["Albuquerque, NM", "us"], ["Cary,North Carolina,United States", "us"], ["Hybrid (UK)", "uk"]] as const) must(countriesOf(place).join() === want, `"${place}" is read as ${countriesOf(place).join() || "no country"}`);
  must(mixed([{ place: "Pune, India" }, { place: "Delhi" }, { place: "London" }, { place: "Austin, TX" }]).map((x) => x.place).join("|") === "Austin, TX|London|Pune, India|Delhi", "countries take turns in a list");
  if (bad.length) { console.error(`Openings: ${bad.join("; ")}`); process.exit(1); }
  console.log("The job reader keeps, drops and dates lists as it should");
}
main();

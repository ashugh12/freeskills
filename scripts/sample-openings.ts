/** Fills content/open-jobs.json with invented openings, to work on the job pages without the network. Never commit the result.
 *  Usage: npm run openings:sample, and later: git checkout content/open-jobs.json */
import { writeFileSync } from "node:fs";
import { build, type Reader } from "./read-openings";

const roles = ["Software Engineer", "Frontend Engineer", "Backend Engineer", "Data Analyst", "Product Designer", "Mechanical Engineer", "Legal", "Marketing", "Finance", "Content Writer", "Machine Learning Engineer", "Security Engineer", "Clinical Operations", "Customer Success", "Firmware Engineer"];
const places = ["Bengaluru, India", "Bangalore", "Hyderabad, India", "San Francisco, CA", "Remote, India", "London", "Berlin", "New York, NY", "Pune, India", "Remote"];
const names = Array.from({ length: 40 }, (_, i) => `Example_${i + 1}`), now = Date.now();
const list = (slug: string) => { const n = Number(slug.slice(7)); return n % 13 === 0 ? [] : roles.flatMap((r, i) => ["", " Intern"].map((t, k) => ({ title: `${r}${t}, Team ${(n + i) % 7}`, url: `https://example.com/${slug}/${i}-${k}`, place: places[(n + i * 3 + k) % places.length], posted: now - ((n * 7 + i * 5) % 90) * 864e5 }))); };
const read: Reader = { greenhouse: async (s) => (s === "example7" ? null : list(s)), lever: async (s) => list(s), ashby: async (s) => list(s) };
const all = names.map((n) => ["greenhouse", n.toLowerCase().replace("_", ""), n] as ["greenhouse", string, string]);
async function main() {
  const old = await build(all, { ...read, greenhouse: async (s) => list(s) }, null, now - 864e5);
  writeFileSync("content/open-jobs.json", JSON.stringify(await build(all, read, old, now))); console.log("Invented openings are in content/open-jobs.json. Do not commit it.");
}
main();

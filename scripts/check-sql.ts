/** Each SQL task must accept its own answer, refuse its first lines, and never crash on nonsense. */
import initSqlJs from "sql.js";
import { interview, seed, tasks } from "../content/backend/practice";
import { libraries } from "../lib/reads";
import { judge, type Db, type Table } from "../lib/sql-judge";

const bad: string[] = [], known = new Set(libraries.backend.reads.map((r) => r.slug));
async function main() {
  const SQL = await initSqlJs(); let now = new SQL.Database();
  const db: Db = { fresh: async () => { now.close(); now = new SQL.Database(); now.exec(seed); }, run: async (sql) => now.exec(sql) as Table[] };
  const others: Record<string, [string, boolean][]> = {
    order: [["SELECT title FROM events ORDER BY price LIMIT 2", false], ["SELECT title FROM events WHERE price > 14 ORDER BY price DESC", true]],
    join: [["SELECT name FROM people WHERE id IN (SELECT person_id FROM bookings WHERE event_id = 2)", true]],
    left: [["SELECT title FROM events WHERE id NOT IN (SELECT event_id FROM bookings)", true]],
    update: [["UPDATE events SET price = 12", false]],
    unique: [["CREATE UNIQUE INDEX x ON bookings (seat, event_id)", true], ["CREATE UNIQUE INDEX x ON bookings (event_id, seat, person_id)", false]],
    index: [["CREATE INDEX x ON bookings (seat)", false], ["CREATE INDEX x ON bookings (person_id, seat)", true]],
  };
  for (const t of tasks) for (const [sql, want] of [[t.answer, true], [t.start, false], ["SELEC nothing", false], ...(others[t.id] ?? [])] as [string, boolean][]) {
    const good = await judge(db, t, sql).then((r) => r.verdict.good, () => false);
    if (good !== want) bad.push(`${t.id}: "${sql}" should ${want ? "" : "not "}be right`);
  }
  for (const x of [...tasks, ...interview]) if (x.read && !known.has(x.read)) bad.push(`no lesson called ${x.read}`);
  for (const x of interview) if (x.good.length !== 4) bad.push(`"${x.q}" does not have four points`);
  if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
  console.log(`${tasks.length} SQL tasks judge right and wrong answers correctly`);
}
main();

import type { Task } from "@/content/backend/practice";

export type Table = { columns: string[]; values: (string | number | null)[][] };
export type Verdict = { good: boolean; text: string };
export type Db = { fresh(): Promise<void>; run(sql: string): Promise<Table[]> };
const same = (rows: Table["values"], order?: boolean) => { const r = rows.map((x) => JSON.stringify(x)); return JSON.stringify(order ? r : r.sort()); };


/** Runs the person's lines on a fresh copy and says what is still missing. It compares results, never the words. */
export async function judge(db: Db, t: Task, mine: string): Promise<{ shown: Table | null; verdict: Verdict }> {
  const c = t.check, no = (text: string) => ({ good: false, text }), yes = { good: true, text: t.so };
  await db.fresh();
  const got = await db.run(mine), last = got.at(-1) ?? null;
  if (c.kind === "rows") {
    await db.fresh();
    const want = (await db.run(t.answer)).at(-1)!;
    if (!last) return { shown: null, verdict: no("No rows came back. Does your line start with SELECT, and does something fit?") };
    if (last.columns.length !== want.columns.length) return { shown: last, verdict: no(`You show ${last.columns.length} ${last.columns.length === 1 ? "column" : "columns"}. The task asks for ${want.columns.length}.`) };
    if (last.values.length !== want.values.length) return { shown: last, verdict: no(`You have ${last.values.length} ${last.values.length === 1 ? "row" : "rows"}. The right answer has ${want.values.length}.`) };
    if (same(last.values, c.order) !== same(want.values, c.order)) return { shown: last, verdict: no(c.order && same(last.values) === same(want.values) ? "The right rows, in the wrong order." : "The right size, but other values. Look at the table again.") };
    return { shown: last, verdict: yes };
  }
  if (c.kind === "after") {
    const now = (await db.run(c.look))[0];
    await db.fresh(); await db.run(t.answer);
    const want = (await db.run(c.look))[0];
    return { shown: now, verdict: same(now.values) === same(want.values) ? yes : no(now.values.length === want.values.length ? "Something changed, but not exactly what the task asks. This is the table now." : "The table does not have the right rows yet. This is how it looks now.") };
  }
  if (c.kind === "refuse") {
    const refused = await db.run(c.bad).then(() => false, () => true), open = await db.run(c.still).then(() => true, () => false);
    return { shown: last, verdict: !refused ? no("We booked seat 1 at event 2 a second time, and the database allowed it.") : !open ? no("Too strict. Now seat 1 at another event is refused too.") : yes };
  }
  const plan = (await db.run(`EXPLAIN QUERY PLAN ${c.of}`))[0], line = String(plan.values[0].at(-1));
  return { shown: { columns: ["What the database will do"], values: [[line]] }, verdict: /SEARCH .*INDEX/.test(line) ? yes : no("It still scans the whole table.") };
}

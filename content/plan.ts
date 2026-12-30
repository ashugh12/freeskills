import type { FieldId } from "./jobs";

/** Everything that can appear in someone's plan. Each card says who it is for, so the page can leave the rest out. */
export type Kind = "map" | "certificate" | "hackathon" | "join" | "repo" | "role" | "read" | "advice";
export type Goal = "work" | "build" | "proof" | "earn" | "customer";
export type Card = {
  id: string;
  kind: Kind;
  title: string;
  by: string;
  line: string;
  href: string;
  /** The large text on the card: a number, a date or a word. */
  big?: string;
  /** Leave out when it suits every field. */
  fields?: FieldId[];
  /** Only for people who code, or only for people who do not. */
  code?: "yes" | "no";
  /** Best match first. */
  goals: Goal[];
  /** Hours a week needed to get something out of it. */
  hours: 1 | 3 | 6;
  /** All the hours of a path together, as an estimate. It tells people how many weeks it takes at their pace. */
  total?: number;
  /** Who may join, or anything to know before starting. */
  note?: string;
  /** The card disappears after this day. */
  until?: string;
  /** Date the page was opened and read. Leave out if nobody has. */
  checked?: string;
};

export type Answers = { goal?: Goal; field?: FieldId; code?: "yes" | "no"; hours?: 1 | 3 | 6 };

export const fits = (x: Card, a: Answers) =>
  (!a.field || !x.fields || x.fields.includes(a.field)) && (!a.code || !x.code || x.code === a.code) &&
  (!a.goal || x.goals.includes(a.goal)) && (!a.hours || x.hours <= a.hours);

/** A short plan. The first card is one of our own paths, with the goal of this person, and inside the time they have.
 *  If none is short enough, the closest one leads, and `needs` says how many hours a week it was planned for. `weeks` is how long it takes at the pace of this person. */
export function plan(all: Card[], a: Answers): { cards: Card[]; first?: Card; needs?: number; weeks?: number } {
  const size = a.hours === 1 ? 5 : a.hours === 3 ? 7 : 9;
  // Something that is finished before the week is over is too small for a person with much time.
  const score = (x: Card) => (a.goal ? 6 - x.goals.indexOf(a.goal) * 2 : 0) + (x.fields ? 1.5 : 0) + (x.hours === a.hours ? 1 : 0) + (x.id.startsWith("everyday") && a.goal === "work" ? 3 : 0) + (x.total && a.hours && x.total < a.hours ? -3 : 0) + (x.id === "portfolio" && a.goal === "proof" ? 3 : 0) + (x.id === "subjects" && a.goal === "work" ? 4 : 0);
  const best = (list: Card[]) => list.sort((x, y) => score(y) - score(x));
  const anyTime = best(all.filter((x) => fits(x, { ...a, hours: undefined }))), inTime = anyTime.filter((x) => fits(x, a));
  // Longer things only fill a plan that is too short.
  const good = [...inTime, ...(inTime.length < 5 ? anyTime.filter((x) => !inTime.includes(x)) : [])];
  const first = inTime.find((x) => x.kind === "map") ?? anyTime.filter((x) => x.kind === "map").sort((x, y) => x.hours - y.hours)[0] ?? good[0];
  const out = first ? [first] : [], used: Partial<Record<Kind, number>> = first ? { [first.kind]: 1 } : {};
  for (const most of [1, 2]) for (const x of good) {
    if (out.length >= size || out.includes(x) || (used[x.kind] ?? 0) >= most) continue;
    out.push(x); used[x.kind] = (used[x.kind] ?? 0) + 1;
  }
  return { cards: out, first, ...(first && a.hours && first.hours > a.hours ? { needs: first.hours } : {}), ...(first?.total && a.hours ? { weeks: Math.ceil(first.total / a.hours) } : {}) };
}

/** The questions, in order: first what somebody wants, then who they are. */
export const choices = { goal: ["build", "proof", "work", "earn", "customer"], field: ["tech", "business", "humanities", "law", "medicine"], code: ["yes", "no"], hours: [1, 3, 6] } as const;
export type Ask = keyof typeof choices;
const order = Object.keys(choices) as Ask[];
/** Every way to complete what is not answered yet. */
const complete = (a: Answers, open: Ask[]): Answers[] => open.reduce<Answers[]>((list, q) => list.flatMap((x) => (choices[q] as readonly unknown[]).map((v) => ({ ...x, [q]: v }) as Answers)), [a]);
const same = (all: Card[], a: Answers) => { const p = plan(all, a); return p.cards.map((c) => c.id).join() + [p.needs, p.weeks]; };
/** Only the questions whose answer changes the plan of this person. A question that changes nothing gets its first answer by itself. */
export function questionsFor(all: Card[], a: Answers): { asked: Ask[]; full: Answers } {
  const asked: Ask[] = [], full: Answers = {};
  let sure = true;
  for (const q of order) {
    if (!sure) { asked.push(q); continue; }
    const rest = complete({ ...full }, order.filter((x) => order.indexOf(x) > order.indexOf(q)));
    const matters = rest.some((r) => new Set((choices[q] as readonly unknown[]).map((v) => same(all, { ...r, [q]: v } as Answers))).size > 1);
    if (!matters) { Object.assign(full, { [q]: choices[q][0] }); continue; }
    asked.push(q);
    if (a[q] !== undefined && (choices[q] as readonly unknown[]).includes(a[q])) Object.assign(full, { [q]: a[q] }); else sure = false;
  }
  return { asked, full };
}

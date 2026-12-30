import type { Opening } from "@/content/openings";
import type { FieldId } from "@/content/jobs";

/** The same openings without the names of the parts, which makes the file about half as long. */
type Row = [title: string, company: string, url: string, field: number, skills: string[], place: string, more: number, flags: number, posted: string, pay?: string];
const fields: FieldId[] = ["tech", "business", "humanities", "law", "medicine"];
export const pack = (type: Opening["type"], list: Opening[]) => ({ v: 1, type, rows: list.map((o): Row => [o.title, o.company, o.url, fields.indexOf(o.field), o.skills, o.place, o.more, +o.india + 2 * +o.remote, o.posted, ...(o.pay ? [o.pay] as [string] : [] as unknown as [string])]) });
/** Also used in the browser, so a broken file must fail here and not in the middle of the page. */
export const unpack = (data: unknown): Opening[] => {
  const d = data as { v: number; type: Opening["type"]; rows: Row[] };
  if (d?.v !== 1 || !Array.isArray(d.rows)) throw new Error("unknown file");
  return d.rows.map(([title, company, url, field, skills, place, more, flags, posted, pay]) => ({ title, company, url, type: d.type, field: fields[field], skills, place, more, india: !!(flags & 1), remote: !!(flags & 2), posted, ...(pay ? { pay } : {}) }));
};
/** A short name for the content. When the list changes, the address of the file changes, so nobody gets an old copy. */
export const version = (x: unknown) => { let h = 5381; for (const c of JSON.stringify(x)) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };

"use client";
import { useEffect, useState } from "react";

const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
/** One line about how old the list is. After three days it says so plainly. */
export function Checked({ read, late = 0, by = "on company job boards" }: { read: string | null; late?: number; by?: string }) {
  const [old, setOld] = useState(0);
  useEffect(() => { const t = setTimeout(() => setOld(read ? Math.floor((Date.now() - Date.parse(`${read}T00:00:00Z`)) / 864e5) : 0), 0); return () => clearTimeout(t); }, [read]);
  if (!read) return null;
  return <p className="job-fresh" data-old={old > 3 || undefined}>{old > 3 ? `Last checked on ${day(read)}, ${old} days ago. Some of these may be closed.` : `Checked on ${day(read)}, ${by}.`}{late > 0 && ` ${late} older ${late === 1 ? "list" : "lists"}.`}</p>;
}

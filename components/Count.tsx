"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { countEvent, countPage, startCounting } from "@/lib/count";

/** Counts each page that is opened, and each press on a referral link. Shows nothing. */
export function Count() {
  const path = usePathname();
  useEffect(() => { const t = setTimeout(countPage, 400); return () => clearTimeout(t); }, [path]); // the title follows the page a moment later
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    const t = setTimeout(startCounting, 1200);
    const press = (e: MouseEvent) => { const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[rel~="sponsored"]'); if (a) countEvent(`join/${/mercor|micro1|begun/.exec(a.hostname)?.[0] ?? a.hostname}`); };
    document.addEventListener("click", press); document.addEventListener("auxclick", press);
    return () => { clearTimeout(t); document.removeEventListener("click", press); document.removeEventListener("auxclick", press); };
  }, []);
  return null;
}

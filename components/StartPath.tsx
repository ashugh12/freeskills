"use client";
import Link from "@/components/Go";
import { countEvent } from "@/lib/count";
import { useDone } from "@/lib/progress";
import { useSay } from "@/lib/say";

export function StartPath({ href, ids, steps }: { href: string; ids: string[]; steps?: { id: string; href: string }[] }) {
  const say = useSay(), done = useDone(), some = [...ids, ...(steps ?? []).map((s) => s.id)].some((x) => done.includes(x)), all = ids.length > 0 && ids.every((x) => done.includes(x)), to = steps?.find((s) => !done.includes(s.id))?.href ?? href;
  const word = say(all ? "Open it again" : some ? "Continue" : to === "#words" ? "Learn the first word" : "Start"), press = () => countEvent(`start/${location.pathname.split("/").filter(Boolean).slice(-2).join("/")}`);
  return to.startsWith("#") ? <a className="button" href={to} onClick={press}>{word}</a> : <Link className="button" href={to} onClick={press}>{word}</Link>;
}

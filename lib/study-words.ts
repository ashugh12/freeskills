import { wordsOf, type Word } from "@/lib/words";

/** The keywords of one humanities subject, with the dozen about AI that everybody needs. */
export const studyWords = (id: string): Word[] => {
  const own = wordsOf(`hu-${id}`), has = new Set(own.map((x) => x.w.toLowerCase()));
  return [...own, ...wordsOf("humanities").filter((x) => x.group === "With AI" && !has.has(x.w.toLowerCase()))].sort((a, b) => a.w.localeCompare(b.w, "en", { sensitivity: "base" }));
};

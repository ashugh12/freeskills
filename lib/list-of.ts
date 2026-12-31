import { studyWords } from "@/lib/study-words";
import { wordsOf } from "@/lib/words";

/** The keywords of a skill or of a subject in the humanities. */
export const listOf = (id: string) => (id.startsWith("hu-") ? studyWords(id.slice(3)) : wordsOf(id));

import type { Lang } from "@/lib/lang";

/** What search engines show for each page: a title and a line. "words" gets the name of the skill and how many words it has. */
type Head = [title: string, line: string];
export const heads: Partial<Record<Lang, { home: Head; learn: Head; tech: Head; frontend: Head; words: (name: string, n: number) => Head }>> = {
  hi: {
    home: ["FreeSkills: नई skills सीखें, बिल्कुल free, बिना login", "Free में नई skill सीखें, कुछ बनाएँ, और उससे कमाएँ। Keywords, सही क्रम, और हिन्दी में अच्छे courses। कोई login नहीं।"],
    learn: ["आगे क्या सीखें", "चार सवालों के जवाब दें और अपना छोटा सा plan पाएँ: free lessons, certificates, hackathons और paid काम।"],
    tech: ["एक tech skill चुनें और उसमें अच्छे बनें, free में", "Frontend, backend, cloud, AI agents, civil, mechanical और बहुत कुछ। एक skill चुनें और एक-एक कदम आगे बढ़ें।"],
    frontend: ["Frontend engineer बनें, हिन्दी में, free", "Frontend के 120 से ज़्यादा keywords आसान हिन्दी में, सही क्रम में free courses, project, interview के शब्द और jobs।"],
    words: (name, n) => [`${name} के ${n} keywords, आसान हिन्दी में`, `${name} के शब्द A से Z तक, आसान हिन्दी में। Interview में पूछे जाने वाले शब्द अलग से दिखाए गए हैं।`],
  },
};

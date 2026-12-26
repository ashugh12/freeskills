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
  ja: {
    home: ["FreeSkills：新しいスキルを無料で、ログインなしで", "新しいスキルを無料で学び、作り、収入につなげよう。キーワード、学ぶ順番、良い教材がそろっています。登録は不要です。"],
    learn: ["次に何を学ぶか", "4つの質問に答えると、無料のレッスン、修了証、ハッカソン、報酬のある仕事から小さなプランができます。"],
    tech: ["技術スキルを1つ選んで、無料で得意になる", "フロントエンド、バックエンド、クラウド、AIエージェント、土木、機械など。1つ選び、1歩ずつ進みます。"],
    frontend: ["フロントエンドエンジニアになる（無料）", "120以上のキーワードをやさしい日本語で。学ぶ順番、無料の教材、作品づくり、面接の言葉、求人まで。"],
    words: (name, n) => [`${name}のキーワード${n}語をやさしく解説`, `${name}の言葉をAからZまで、やさしい日本語で。面接でよく聞かれる言葉には印があります。`],
  },
  de: {
    home: ["FreeSkills: neue Skills kostenlos lernen, ohne Login", "Lerne kostenlos einen neuen Skill, bau etwas damit und verdiene damit. Fachwörter, die richtige Reihenfolge und gute Kurse. Ohne Anmeldung."],
    learn: ["Was du als Nächstes lernst", "Beantworte vier Fragen und bekomm einen kleinen Plan: kostenlose Lektionen, Zertifikate, Hackathons und bezahlte Arbeit."],
    tech: ["Wähle einen Technik-Skill und werde gut darin, kostenlos", "Frontend, Backend, Cloud, KI-Agenten, Bau, Maschinenbau und mehr. Wähle einen Skill und geh Schritt für Schritt."],
    frontend: ["Frontend Engineer werden, kostenlos und auf Deutsch", "Über 120 Fachwörter in einfachem Deutsch, kostenlose Kurse in der richtigen Reihenfolge, Projekte, Fragen aus Vorstellungsgesprächen und Jobs."],
    words: (name, n) => [`${name}: ${n} Fachwörter, einfach erklärt`, `Die Wörter für ${name} von A bis Z, in einfachem Deutsch. Was im Vorstellungsgespräch oft gefragt wird, ist markiert.`],
  },
  fr: {
    home: ["FreeSkills : apprendre gratuitement, sans compte", "Apprends gratuitement une nouvelle compétence, construis avec, puis gagne ta vie. Mots-clés, bon ordre et bons cours. Sans inscription."],
    learn: ["Quoi apprendre ensuite", "Réponds à quatre questions et reçois un petit plan : leçons gratuites, certificats, hackathons et travail payé."],
    tech: ["Choisis une compétence technique et deviens bon, gratuitement", "Frontend, backend, cloud, agents IA, génie civil, mécanique et plus. Choisis une compétence et avance étape par étape."],
    frontend: ["Devenir frontend engineer, gratuitement et en français", "Plus de 120 mots-clés en français simple, des cours gratuits dans le bon ordre, des projets, les mots des entretiens et des offres."],
    words: (name, n) => [`${name} : ${n} mots-clés expliqués simplement`, `Les mots de ${name} de A à Z, en français simple. Ceux qu'on demande souvent en entretien sont marqués.`],
  },
  zh: {
    home: ["FreeSkills：免费学习新技能，无需登录", "免费学一项新技能，用它做东西，再靠它赚钱。关键词、正确的顺序和好教程都在这里，无需注册。"],
    learn: ["接下来学什么", "回答四个问题，得到一份小计划：免费课程、证书、黑客松和有偿工作。"],
    tech: ["选一项技术技能，免费把它学好", "前端、后端、云、AI 智能体、土木、机械等等。选一项，一步一步来。"],
    frontend: ["免费成为前端工程师", "120 多个关键词，用简单的中文讲清楚；按顺序的免费教程、项目、面试常问的词和招聘信息。"],
    words: (name, n) => [`${name}：${n} 个关键词，简单讲清楚`, `${name} 的词汇从 A 到 Z，用简单的中文解释。面试常问的词有标记。`],
  },
};

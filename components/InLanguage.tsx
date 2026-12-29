import type { Metadata } from "next";
import { Choose } from "@/components/Branches";
import { Film } from "@/components/Film";
import { Glossary } from "@/components/Glossary";
import { LearnPage } from "@/components/LearnPage";
import { SkillSwitch } from "@/components/SkillSwitch";
import { SkillPage } from "@/components/SkillPage";
import { branches } from "@/content/branches";
import { heads } from "@/content/i18n/heads";
import { skill, skills } from "@/content/skills";
import { areaTiles } from "@/lib/branch-tiles";
import { allWords, languages, type Lang } from "@/lib/lang";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";
import { translate } from "@/lib/translate";
import { wordsOf } from "@/lib/words";

/** The pages that every language has. Each folder in app/ only says which language it is. */
const page = (lang: Lang, path: string, [title, description]: [string, string], card: string, whole = false): Metadata => ({ title: whole ? { absolute: title } : title, description, ...shareCard(card), alternates: languages(site.url, `/${lang}${path}`) });
export const Home = () => <Film />;
export const homeHead = (lang: Lang) => page(lang, "/", heads[lang]!.home, "home", true);
export const Learn = ({ lang }: { lang: Lang }) => <LearnPage lang={lang} />;
export const learnHead = (lang: Lang) => page(lang, "/learn/", heads[lang]!.learn, "learn");
export const Tech = ({ lang }: { lang: Lang }) => <><div className="wrap sw-row"><SkillSwitch on="me" /></div><Choose areas={translate(lang, areaTiles)} /></>;
export const techHead = (lang: Lang) => page(lang, "/tech/", heads[lang]!.tech, "skills");
export const Frontend = ({ lang }: { lang: Lang }) => <SkillPage k={skill("frontend")!} lang={lang} />;
export const frontendHead = (lang: Lang) => page(lang, "/tech/frontend/", heads[lang]!.frontend, "frontend");

const all = [...skills, ...branches];
export type Which = { params: Promise<{ branch: string }> };
export const wordLists = (lang: Lang) => all.filter((k) => allWords.includes(lang) || k.slug === "frontend").map((k) => ({ branch: k.slug }));
export const wordsHead = (lang: Lang) => async ({ params }: Which) => { const { branch } = await params; return page(lang, `/tech/${branch}/words/`, heads[lang]!.words(translate(lang, all.find((k) => k.slug === branch)!.name), wordsOf(branch, lang).length), branch); };
export const WordsIn = async ({ lang, params }: Which & { lang: Lang }) => <Glossary slug={(await params).branch} lang={lang} />;

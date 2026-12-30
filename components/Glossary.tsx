import "@/app/styles/skill.css";
import { FindWords } from "@/components/FindWords";
import Link from "@/components/Go";
import { branches } from "@/content/branches";
import { skills } from "@/content/skills";
import { has, type Lang } from "@/lib/lang";
import { pickOf } from "@/content/picks";
import { Trail } from "@/lib/seo";
import { homeOf } from "@/lib/home-of";
import { translate } from "@/lib/translate";
import { T } from "@/lib/say";
import { subject } from "@/content/people/subjects";
import { studyWords } from "@/lib/study-words";
import { wordsOf } from "@/lib/words";

/** Every keyword of one skill with its meaning, on one page. */
export function Glossary({ slug, lang = "en" }: { slug: string; lang?: Lang }) {
  const pick = pickOf(slug), k = pick ?? (slug === "humanities" ? { name: "Humanities" } : slug.startsWith("hu-") ? subject(slug.slice(3))! : [...skills, ...branches].find((x) => x.slug === slug)!), words = slug.startsWith("hu-") ? studyWords(slug.slice(3)) : wordsOf(slug, lang), name = translate(lang, k.name), letters = [...new Set(words.map((x) => x.w[0].toUpperCase()))];
  return (
    <div className="glossary wrap">
      {lang === "en" && <Trail to={[[k.name, homeOf(slug)], ["Keywords", `${homeOf(slug)}words/`]]} />}
      <p>{pick || slug.startsWith("hu") ? <Link href={homeOf(slug)}>{name}</Link> : has(lang, `/tech/${slug}/`) ? <Link href={`/tech/${slug}/`}>{name}</Link> : <><Link href="/tech/"><T>Skills</T></Link>, <Link href={`/tech/${slug}/`} data-as-is hrefLang="en"><T name={name}>{"{name}, the full path in English"}</T></Link></>}</p>
      <h1><T n={words.length} name={name}>{lang === "en" ? "{n} words to know" : "{name}: {n} words to know"}</T></h1>
      <p className="lead">{lang === "en" ? <>From A to Z. A <mark>marked</mark> word is often asked in interviews.</> : <T>From A to Z. The coloured words are often asked in interviews.</T>}</p>
      <FindWords total={words.length} />
      <nav aria-label="A to Z">{letters.map((l) => <a key={l} href={`#${l}`}>{l}</a>)}</nav>
      {letters.map((l) => (
        <section key={l} id={l} data-letter aria-label={l}><h2>{l}</h2><dl>{words.filter((x) => x.w[0].toUpperCase() === l).map((x) => <div key={x.w}><dt>{x.ask ? <mark>{x.w}</mark> : x.w}</dt><dd>{x.m}</dd></div>)}</dl></section>
      ))}
    </div>
  );
}

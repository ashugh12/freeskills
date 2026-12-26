import { wordLists, wordsHead, WordsIn, type Which } from "@/components/InLanguage";

export const dynamicParams = false;
export const generateStaticParams = () => wordLists("de");
export const generateMetadata = wordsHead("de");
export default function Page({ params }: Which) { return <WordsIn lang="de" params={params} />; }

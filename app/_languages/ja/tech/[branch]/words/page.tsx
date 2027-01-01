import { wordLists, wordsHead, WordsIn, type Which } from "@/components/InLanguage";

export const dynamicParams = false;
export const generateStaticParams = () => wordLists("ja");
export const generateMetadata = wordsHead("ja");
export default function Page({ params }: Which) { return <WordsIn lang="ja" params={params} />; }

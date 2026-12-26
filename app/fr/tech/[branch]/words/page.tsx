import { wordLists, wordsHead, WordsIn, type Which } from "@/components/InLanguage";

export const dynamicParams = false;
export const generateStaticParams = () => wordLists("fr");
export const generateMetadata = wordsHead("fr");
export default function Page({ params }: Which) { return <WordsIn lang="fr" params={params} />; }

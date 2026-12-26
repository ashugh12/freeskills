import { wordLists, wordsHead, WordsIn, type Which } from "@/components/InLanguage";

export const dynamicParams = false;
export const generateStaticParams = () => wordLists("zh");
export const generateMetadata = wordsHead("zh");
export default function Page({ params }: Which) { return <WordsIn lang="zh" params={params} />; }

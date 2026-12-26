import { wordLists, wordsHead, WordsIn, type Which } from "@/components/InLanguage";

export const dynamicParams = false;
export const generateStaticParams = () => wordLists("hi");
export const generateMetadata = wordsHead("hi");
export default function Page({ params }: Which) { return <WordsIn lang="hi" params={params} />; }

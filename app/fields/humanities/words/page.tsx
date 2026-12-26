import type { Metadata } from "next";
import { Glossary } from "@/components/Glossary";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Humanities keywords with simple meanings",
  description: "Psychology, sociology, philosophy, history, languages and AI: the words to know, from A to Z, each in one plain sentence.",
  alternates: { canonical: `${site.url}/fields/humanities/words/` },
};
export default function HumanitiesWords() { return <Glossary slug="humanities" />; }

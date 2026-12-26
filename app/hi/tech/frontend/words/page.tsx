import type { Metadata } from "next";
import { Glossary } from "@/components/Glossary";
import { languages } from "@/lib/lang";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Frontend के keywords, आसान हिन्दी में", description: "Closure, DOM, event loop, hoisting और बाकी सब, A से Z तक, आसान हिन्दी में। Interview में पूछे जाने वाले शब्द अलग से दिखाए गए हैं।", alternates: languages(site.url, "/hi/tech/frontend/words/") };
export default function Page() { return <Glossary slug="frontend" lang="hi" />; }

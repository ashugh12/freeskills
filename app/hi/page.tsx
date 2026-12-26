import type { Metadata } from "next";
import { Film } from "@/components/Film";
import { languages } from "@/lib/lang";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: { absolute: "FreeSkills: नई skills सीखें, बिल्कुल free, बिना login" }, description: "Free में नई skill सीखें, कुछ बनाएँ, और उससे कमाएँ। Keywords, सही क्रम, और हिन्दी में अच्छे courses। कोई login नहीं।", alternates: languages(site.url, "/hi/") };
export default function Home() { return <Film />; }

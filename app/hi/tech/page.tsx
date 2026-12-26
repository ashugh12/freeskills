import type { Metadata } from "next";
import { Choose } from "@/components/Branches";
import { areaTiles } from "@/lib/branch-tiles";
import { languages } from "@/lib/lang";
import { site } from "@/lib/site";
import { translate } from "@/lib/translate";

export const metadata: Metadata = { title: "एक tech skill चुनें और उसमें अच्छे बनें, free में", description: "Frontend, backend, cloud, AI agents, civil, mechanical और बहुत कुछ। एक skill चुनें और एक-एक कदम आगे बढ़ें।", alternates: languages(site.url, "/hi/tech/") };
export default function Tech() { return <Choose areas={translate("hi", areaTiles)} />; }

import type { Metadata } from "next";
import { OpeningsPage } from "@/components/OpeningsPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Internships in tech, business, law and medicine", description: "Open internships and trainee places from company job boards. Filter by skill, country or remote.", alternates: { canonical: `${site.url}/jobs/internships/` } };
export default function Page() { return <OpeningsPage type="intern" />; }

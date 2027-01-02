import type { Metadata } from "next";
import { OpeningsPage } from "@/components/OpeningsPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Full-time jobs for the skills you learn", description: "Open full-time roles from company job boards, in tech, business, design, law and medicine. Filter by skill, country or remote.", alternates: { canonical: `${site.url}/jobs/full-time/` } };
export default function Page() { return <OpeningsPage type="full" />; }

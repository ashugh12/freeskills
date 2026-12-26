import type { Metadata } from "next";
import { ForYou } from "@/components/ForYou";
import { Continue } from "@/components/HomeMap";
import { cards } from "@/content/cards";
import { dailies } from "@/content/daily";
import { areaDoors } from "@/lib/branch-tiles";
import { fields } from "@/content/fields";
import { site } from "@/lib/site";
import { fieldSteps, trackSteps } from "@/lib/steps";
import { tracks } from "@/content/tracks";

export const metadata: Metadata = {
  title: "Find what to learn next",
  description: "Answer four questions and get a short plan: free lessons, certificates, hackathons and paid work that fit you.",
  alternates: { canonical: `${site.url}/learn/` },
};

export default function Learn() {
  return (
    <>
      <Continue maps={[
        ...fields.map((f) => ({ id: f.id as string, name: f.name, color: f.color, steps: fieldSteps(f).map(({ id, title, href }) => ({ id, title, href })) })),
        ...tracks.map((t) => ({ id: t.slug, name: t.title, color: "#17171b", steps: trackSteps(t).map(({ id, title, href }) => ({ id, title, href: href?.startsWith("#") ? `/roles/${t.slug}/${href}` : href })) })),
      ]} />

      <ForYou cards={cards} doors={areaDoors} dailies={dailies} />
    </>
  );
}

import { ForYou } from "@/components/ForYou";
import { Continue } from "@/components/HomeMap";
import { cards } from "@/content/cards";
import { dailies } from "@/content/daily";
import { areaDoors } from "@/lib/branch-tiles";
import { packs } from "@/content/people/humanities";
import { picks } from "@/content/picks";
import { fields } from "@/content/fields";
import type { Lang } from "@/lib/lang";
import { translate } from "@/lib/translate";
import { fieldSteps, trackSteps } from "@/lib/steps";
import { tracks } from "@/content/tracks";

/** The learn page, in any language. */
export function LearnPage({ lang = "en" }: { lang?: Lang }) {
  return (
    <>
      <Continue maps={[
        ...fields.map((f) => ({ id: f.id as string, name: f.name, color: f.color, steps: fieldSteps(f).map(({ id, title, href }) => ({ id, title, href })) })),
        ...tracks.map((t) => ({ id: t.slug, name: t.title, color: "#17171b", steps: trackSteps(t).map(({ id, title, href }) => ({ id, title, href: href?.startsWith("#") ? `/roles/${t.slug}/${href}` : href })) })),
      ]} />

      <ForYou picks={translate(lang, [picks.find((p) => p.kind === "hot")!, picks.find((p) => p.kind === "underdog")!].map((p) => ({ id: p.id, name: p.name, card: p.card, hot: p.kind === "hot" })))} cards={translate(lang, cards)} doors={translate(lang, areaDoors)} subjects={packs.map(({ id, name, line }) => ({ id, name, line }))} dailies={translate(lang, dailies)} />
    </>
  );
}

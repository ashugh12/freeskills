import { Shelves, Videos } from "@/components/BackendParts";
import { RoleCards, Rooms } from "@/components/FrontendParts";
import { Reader } from "@/components/Reader";
import { Subjects } from "@/components/Subjects";
import { TakeSkill } from "@/components/TakeSkill";
import { Words } from "@/components/Words";
import { packs, roles, shelves, videos } from "@/content/people/humanities";
import { site } from "@/lib/site";
import { wordsOf } from "@/lib/words";

/** What people learn who study people, words and ideas: subjects first, then words, tools, videos and jobs. */
export function People() {
  const words = wordsOf("humanities");
  return (
    <>
      <section aria-labelledby="subjects">
        <h2 id="subjects">Pick your subject</h2>
        <p className="muted">Start with the first card. It is for everybody.</p>
        <Subjects list={packs.map(({ id, name, line, reads }) => ({ id, name, line, cards: reads.map(({ slug, title, hook }) => ({ slug, title, hook })) }))} />
      </section>
      <section aria-labelledby="more-help">
        <h2 id="more-help">Words, tools and jobs</h2>
        <Rooms rooms={[
          { id: "words", name: "Keywords", body: <Words slug="humanities" words={words} /> },
          { id: "shelf", name: "Free tools", body: <Shelves shelves={shelves} /> },
          { id: "watch", name: "Watch", body: <Videos videos={videos} /> },
          { id: "hired", name: "Jobs", body: <><p className="lead">Point at a card, or tap it, and it turns over. Years are typical, not a rule.</p><RoleCards roles={roles} /></> },
        ]} />
      </section>
      <TakeSkill url={`${site.basePath}/skills/humanities.md`} name="Humanities with AI" words={words.length} what="all lessons, prompts and sources" />
      <Reader skill="humanities" />
    </>
  );
}

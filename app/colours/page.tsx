import "@/app/styles/prompts.css";
import "@/app/styles/colours.css";
import type { Metadata } from "next";
import { FirstWords } from "@/components/FirstWords";
import { JobSkill } from "@/components/JobSkill";
import { Themes } from "@/components/Themes";
import { jobWords } from "@/content/first-words";
import { sources, steps, themes } from "@/content/themes";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `${themes.length} colour themes you can try on a real website`, description: `Tap a colour theme and this whole website changes. Find one by feeling, check its contrast, and copy it for CSS, Tailwind or your AI. Free, with six steps to pick your own colours.`, ...shareCard("colours"), alternates: { canonical: `${site.url}/colours/` } };
export default function Page() {
  return (
    <div className="methods-page colours wrap">
      <Trail to={[["Build", "/build/"], ["Colours", "/colours/"]]} />
      <h1>Pick a colour. The whole site changes</h1>
      <p className="lead">{themes.length} themes, tried on a real website: this one. What should yours feel like?</p>
      <FirstWords words={jobWords["pick-colours"]} />
      <Themes />
      <section className="th-steps" aria-labelledby="how"><h2 id="how">How we pick colours</h2><p className="lead">The same six steps work for a shop, an app or a poster.</p>
        <div className="th-share" role="img" aria-label="60 percent page, 30 percent quiet tones, 10 percent main colour"><span>60 page</span><span>30 quiet</span><span>10</span></div>
        <ol>{steps.map(([t, x]) => <li key={t}><h3>{t}</h3><p>{x}</p></li>)}</ol>
        <p className="fine">What a colour feels like is habit and culture, not a law. Ask five people who will use your page. Sources: {sources.map(([t, u], i) => <span key={u}>{i > 0 && ", "}<a href={u} target="_blank" rel="noopener noreferrer">{t}<span className="sr-only"> (opens in a new tab)</span></a></span>)}.</p>
      </section>
      <JobSkill name="pick-colours" />
    </div>
  );
}

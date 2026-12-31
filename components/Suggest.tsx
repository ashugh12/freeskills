import { Away } from "@/components/Away";
import { site } from "@/lib/site";

const to = `${site.repo}/issues/new?template=suggest-a-skill.yml`;
/** The list grows on GitHub, so it needs no database and no login of ours. */
export const Suggest = () => <p className="lib-suggest">Do you know a good free skill that is missing? <a href={to} target="_blank" rel="noopener noreferrer">Suggest it on GitHub<Away url={to} /></a></p>;

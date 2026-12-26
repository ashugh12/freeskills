import { T } from "@/lib/say";
import { site } from "@/lib/site";

/** Logos from each company's own website, on their own: no tile, no depth, never stretched.
 *  micro1 and Turing are the plain black versions, because their sites show them in white on black. */
const logos: Record<string, [file: string, width: number, height: number]> = {
  mercor: ["mercor.svg", 54, 47], micro1: ["micro1.svg", 72, 16], handshake: ["handshake.svg", 56, 56], turing: ["turing.webp", 74, 12], begun: ["begun.svg", 56, 56],
};
/** The company's name always stands beside it, so the picture itself is silent for screen readers. */
export function CompanyLogo({ id, name }: { id: string; name: string }) {
  const l = logos[id];
  return <span className="logo-plate" aria-hidden="true">{l ? <img src={`${site.basePath}/logos/${l[0]}`} width={l[1]} height={l[2]} alt="" loading="lazy" decoding="async" /> : <b>{name[0].toUpperCase()}</b>}</span>;
}
export const LogoNote = () => <T>Logos belong to their owners. FreeSkills is not run or endorsed by these companies.</T>;

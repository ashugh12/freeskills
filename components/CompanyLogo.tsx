import { site } from "@/lib/site";

/** Logos taken from each company's own website, never stretched or tilted. The block behind is 3D, the logo on its face stays flat. micro1 and Turing are the plain black versions, because their sites show them in white. */
const logos: Record<string, [file: string, width: number, height: number]> = {
  mercor: ["mercor.svg", 38, 33], micro1: ["micro1.svg", 58, 13], handshake: ["handshake.svg", 42, 42], turing: ["turing.webp", 66, 10], begun: ["begun.svg", 42, 42],
};
/** The company's name always stands beside it, so the picture itself is silent for screen readers. */
export function CompanyLogo({ id, name }: { id: string; name: string }) {
  const l = logos[id];
  return <span className="logo-plate" data-company={id} aria-hidden="true"><span className="logo-face">{l ? <img src={`${site.basePath}/logos/${l[0]}`} width={l[1]} height={l[2]} alt="" loading="lazy" decoding="async" /> : <b>{name[0].toUpperCase()}</b>}</span></span>;
}
export const LogoNote = () => <>Logos belong to their owners. FreeSkills is not run or endorsed by these companies.</>;

import { CommandLine } from "@/components/AiSkillCard";
import Link from "@/components/Go";
import { howToAdd } from "@/components/HowToAdd";
import { doSkills } from "@/lib/do-skills";
import { site } from "@/lib/site";

/** The same page as a skill for an AI app: one file to download, one line to copy, or through the connector. */
export function JobSkill({ name }: { name: string }) {
  const k = doSkills().find((x) => x.name === name)!;
  return (
    <section className="ra-skill job-skill" aria-labelledby={`skill-${name}`}>
      <h2 id={`skill-${name}`}>Give it to your AI</h2>
      <p>{k.line} Then say: <q>{k.ask}</q></p>
      <p className="job-skill-do"><a className="button" href={`${site.basePath}/skills/${name}.zip`} download data-count={`zip/${name}`}>Download the skill</a> <Link className="button quiet" href="/connect/">Or add all skills at once</Link></p>
      <details><summary>How to add it to Claude</summary>{howToAdd.claude}</details>
      <details><summary>For Claude Code, Codex or Cursor</summary><CommandLine text={`npx skills add ashugh12/freeskills --skill ${name}`} id={name} /></details>
    </section>
  );
}
/** All skills that do a job, as a list. */
export const JobSkills = () => <ul className="job-skills">{doSkills().map((k) => <li key={k.name}><Link href={k.page}><strong>{k.title}</strong><span>{k.line}</span></Link><a href={`${site.basePath}/skills/${k.name}.zip`} download data-count={`zip/${k.name}`}>Download<span className="sr-only"> {k.title}</span></a></li>)}</ul>;

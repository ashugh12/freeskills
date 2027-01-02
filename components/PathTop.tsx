import type { ReactNode } from "react";
import Link from "@/components/Go";
import { Icon as Picture } from "@/components/Icon";
import { FirstWords } from "@/components/FirstWords";
import { CourseDone } from "@/components/Together";
import { StartPath } from "@/components/StartPath";
import { T } from "@/lib/say";

/** Every path opens like this: where you are, what you make, how long it takes, what you need, and one button. */
export function PathTop({ crumbs, icon, title, lead, make, time, need, first, slug, start, children }: {
  crumbs: [name: string, href: string][]; icon?: ReactNode; title: string; lead: ReactNode; make: string; time: string; need: string;
  /** The six words that come before everything else. */
  first?: [word: string, means: string][]; slug?: string;
  /** Where the button goes. With `ids`, it says Continue once something is done. */
  start: { href: string; ids: string[]; steps?: { id: string; href: string }[] }; children?: ReactNode;
}) {
  return (
    <header className="path-top">
      <nav className="crumbs" aria-label="You are here">{crumbs.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}</nav>
      <div className="path-name">{icon}<div><h1>{title}</h1><p className="lead">{lead}</p></div></div>
      {first && <FirstWords words={first} slug={slug} />}
      <dl className="path-facts"><div><dt><T>You make</T></dt><dd>{make}</dd></div><div><dt><T>Time</T></dt><dd>{time}</dd></div><div><dt><T>You need</T></dt><dd>{need}</dd></div></dl>
      <CourseDone name={title} ids={start.ids} />
      <p className="path-go"><StartPath {...start} />{children}</p>
    </header>
  );
}
export const PathIcon = ({ slug }: { slug: string }) => <Picture slug={slug} />;

"use client";
import { TogetherLine } from "@/components/Together";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/Go";
import { shell } from "@/content/i18n/shell";
import { bare, guess, langOf, langs, twin, type Lang } from "@/lib/lang";
import { Report } from "@/components/Report";
import { site } from "@/lib/site";

export const useShell = () => { const lang = langOf(usePathname()); return { lang, say: (s: string) => shell[lang]?.[s] ?? s }; };
const KEY = "freeskills-lang";
const remember = (l: string) => { try { localStorage.setItem(KEY, l); } catch {} };

const outside = (box: React.RefObject<HTMLDetailsElement | null>) => {
  const out = (e: Event) => { if (box.current?.open && !(e.target instanceof Node && box.current.contains(e.target))) box.current.open = false; };
  const esc = (e: KeyboardEvent) => { if (e.key === "Escape" && box.current?.open) { box.current.open = false; box.current.querySelector("summary")?.focus(); } };
  document.addEventListener("pointerdown", out); document.addEventListener("focusin", out); document.addEventListener("keydown", esc);
  return () => { document.removeEventListener("pointerdown", out); document.removeEventListener("focusin", out); document.removeEventListener("keydown", esc); };
};
/** The three places of the site, and what belongs to each. The menu is the same at every width. */
const places: [name: string, href: string, owns: RegExp][] = [
  ["Learn", "/learn/", /^\/(learn|explore|evaluation-methods|basics|tech|fields|foundations|picks|roles\/(?!open-source))/],
  ["Build", "/build/", /^\/(build|repos|github|project|prompts|colours|ux|motion|video|earn|roles\/open-source)/],
  ["Jobs", "/jobs/internships/", /^\/(jobs|platforms)/],
];

/** The language of the page. If the browser or the clock suggests another one, the button offers it in that language. Nothing is sent anywhere. */
function Languages() {
  const path = usePathname(), { say, lang } = useShell(), box = useRef<HTMLDetailsElement>(null), [hint, setHint] = useState<Lang | null>(null);
  const there = langs.flatMap((l) => { const to = twin(path, l.id); return to ? [{ ...l, to }] : []; }), now = langs.find((l) => l.id === lang)!;
  useEffect(() => (box.current ? outside(box) : undefined), [there.length]);
  useEffect(() => {
    const t = setTimeout(() => { try { if (localStorage.getItem(KEY)) return; } catch { return; } setHint(guess(navigator.languages, Intl.DateTimeFormat().resolvedOptions().timeZone)); }, 0);
    return () => clearTimeout(t);
  }, [path]);
  if (there.length < 2) return null;
  const offer = lang === "en" ? there.find((l) => l.id === hint) : undefined, close = () => { if (box.current) box.current.open = false; }, pick = (l: string) => { remember(l); setHint(null); close(); };
  return (
    <details className="lang-swap" ref={box} data-offer={!!offer || undefined}><summary aria-label={offer ? `${say("Language")}: ${now.name}. ${offer.ask}` : `${say("Language")}: ${now.name}`}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3.6 6 3.6 9s-.6 6-3.6 9c-3-3-3.6-6-3.6-9s.6-6 3.6-9z" /></svg><span lang={offer?.id}>{offer ? offer.yes : now.name}</span></summary>
      <ul>
        {offer && <li className="lang-offer"><Link href={offer.to} data-as-is lang={offer.id} hrefLang={offer.id} onClick={() => pick(offer.id)}>{offer.yes}</Link></li>}
        {there.filter((l) => l !== offer).map((l) => <li key={l.id}><Link href={l.to} data-as-is lang={l.id} hrefLang={l.id} aria-current={l.id === lang ? "true" : undefined} onClick={() => pick(l.id)}>{l.name}</Link></li>)}
      </ul></details>
  );
}
function More() {
  const { say } = useShell(), box = useRef<HTMLDetailsElement>(null), close = () => { if (box.current) box.current.open = false; };
  useEffect(() => outside(box), []);
  return (
    <details className="lang-swap more-menu" ref={box}><summary aria-label={say("More")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg></summary>
      <ul>
        {([["Skills for your AI", "/ai-skills/"], ["Find a repo", "/github/"], ["Design and prompts", "/prompts/"], ["Change the colours", "/colours/"], ["About", "/about/"]] as const).map(([name, href]) => <li key={href}><Link href={href} onClick={close}>{say(name)}</Link></li>)}
        <li><button type="button" onClick={() => { close(); dispatchEvent(new Event("report-problem")); }}>{say("Report a problem")}</button></li>
      </ul></details>
  );
}
export function Menu() {
  const path = usePathname(), at = bare(path), { say, lang } = useShell(), tools = <div className="head-tools"><Languages /><More /></div>;
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  if (at === "/") return tools;
  return <><nav aria-label={say("Main")}>{places.map(([name, href, owns]) => <Link key={href} href={href} aria-current={at === href ? "page" : owns.test(at) ? "true" : undefined}>{say(name)}</Link>)}</nav>{tools}</>;
}
export const Skip = () => <a className="skip" href="#main">{useShell().say("Skip to content")}</a>;
export function Foot() {
  const { say } = useShell();
  return (
    <footer className="site-footer"><div className="wrap">
      <p>{say("FreeSkills is free and open source. Your progress stays in this browser.")}</p>
      <TogetherLine />
      <div className="foot-links"><Link href="/tech/">{say("All skills")}</Link><Link href="/ai-skills/">{say("Skills for your AI")}</Link><Link href="/jobs/internships/">{say("All jobs")}</Link><Link href="/earn/">{say("Earn")}</Link><Link href="/roles/open-source/">{say("Open source")}</Link><Link href="/github/">{say("Find a repo")}</Link><Link href="/repos/">{say("Repos")}</Link><Link href="/platforms/">{say("Platforms")}</Link><Link href="/colours/">{say("Colours")}</Link><Link href="/about/">{say("About")}</Link><a href={site.repo}>GitHub</a><Report say={say} /></div>
    </div></footer>
  );
}

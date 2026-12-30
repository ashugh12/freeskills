"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/Go";
import { shell } from "@/content/i18n/shell";
import { bare, guess, langOf, langs, twin, type Lang } from "@/lib/lang";
import { Report } from "@/components/Report";
import { site } from "@/lib/site";

export const useShell = () => { const lang = langOf(usePathname()); return { lang, say: (s: string) => shell[lang]?.[s] ?? s }; };
const KEY = "freeskills-lang";
const remember = (l: string) => { try { localStorage.setItem(KEY, l); } catch {} };

export function Menu() {
  const path = usePathname(), { say, lang } = useShell(), home = bare(path) === "/", there = langs.flatMap((l) => { const to = twin(path, l.id); return to ? [{ ...l, to }] : []; });
  const box = useRef<HTMLDetailsElement>(null);
  useEffect(() => { const out = (e: Event) => { if (box.current?.open && !(e.target instanceof Node && box.current.contains(e.target))) box.current.open = false; }, esc = (e: KeyboardEvent) => { if (e.key === "Escape" && box.current) box.current.open = false; }; document.addEventListener("pointerdown", out); document.addEventListener("keydown", esc); return () => { document.removeEventListener("pointerdown", out); document.removeEventListener("keydown", esc); }; }, []);
  const swap = there.length > 1 && (
    <details className="lang-swap" ref={box}><summary aria-label={`${say("Language")}: ${langs.find((l) => l.id === lang)!.name}`}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3.6 6 3.6 9s-.6 6-3.6 9c-3-3-3.6-6-3.6-9s.6-6 3.6-9z" /></svg><span>{langs.find((l) => l.id === lang)!.name}</span></summary>
      <ul>{there.map((l) => <li key={l.id}><Link href={l.to} data-as-is lang={l.id} hrefLang={l.id} aria-current={l.id === lang ? "true" : undefined} onClick={() => { remember(l.id); if (box.current) box.current.open = false; }}>{l.name}</Link></li>)}</ul></details>
  );
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  if (home) return <div className="lang-home">{swap}</div>;
  return (
    <nav aria-label="Main">
      <Link href="/learn/">{say("Learn")}</Link><Link href="/tech/">{say("Skills")}</Link><Link href="/github/">{say("GitHub")}</Link><Link href="/roles/open-source/">{say("Open source")}</Link><Link href="/jobs/internships/">{say("Jobs")}</Link><Link href="/earn/">{say("Earn")}</Link><Link href="/about/">{say("About")}</Link>{swap}
    </nav>
  );
}
export const Skip = () => <a className="skip" href="#main">{useShell().say("Skip to content")}</a>;
export function Foot() {
  const { say } = useShell();
  return (
    <footer className="site-footer"><div className="wrap">
      <p>{say("FreeSkills is free and open source. Your progress stays in this browser.")}</p>
      <div className="foot-links"><Link href="/tech/">{say("All skills")}</Link><Link href="/ai-skills/">{say("Skill library")}</Link><Link href="/jobs/internships/">{say("All jobs")}</Link><Link href="/connect/">{say("In your AI app")}</Link><Link href="/github/">{say("GitHub Magic")}</Link><Link href="/repos/">{say("Repos")}</Link><Link href="/platforms/">{say("Platforms")}</Link><Link href="/about/">{say("About")}</Link><a href={site.repo}>GitHub</a><Report say={say} /></div>
    </div></footer>
  );
}

/** Asks once if somebody wants their own language. The clock and the browser's languages are the only hints, nothing is sent anywhere. */
export function AskLang() {
  const path = usePathname(), router = useRouter(), [to, setTo] = useState<Lang | null>(null), there = to && twin(path, to);
  useEffect(() => {
    const t = setTimeout(() => {
      try { if (localStorage.getItem(KEY)) return; } catch { return; }
      if (langOf(path) !== "en") return;
      setTo(guess(navigator.languages, Intl.DateTimeFormat().resolvedOptions().timeZone));
    }, path === "/" ? 3000 : 1200);
    return () => clearTimeout(t);
  }, [path]);
  if (!there) return null;
  const l = langs.find((x) => x.id === to)!, close = (keep: string) => { remember(keep); setTo(null); };
  return (
    <aside className="ask-lang" lang={l.id} aria-label={l.ask}><button type="button" onClick={() => { close(l.id); router.push(there); }}>{l.yes}</button><button type="button" aria-label={l.no} onClick={() => close("en")}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" /></svg></button></aside>
  );
}

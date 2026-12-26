"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "@/components/Go";
import { langOf, langs, twin, type Lang } from "@/lib/lang";
import { site } from "@/lib/site";

/** The words around every page, so that no page has to carry a whole dictionary for them. */
const hi: Record<string, string> = {
  Learn: "सीखें", Skills: "Skills", "Open source": "Open source", Jobs: "Jobs", Earn: "कमाएँ", About: "हमारे बारे में",
  "FreeSkills is free and open source. Your progress stays in this browser.": "FreeSkills free है और open source है। आपकी progress इसी browser में रहती है।",
  "All jobs": "सारी jobs", Repos: "Repos", Platforms: "Platforms", "Report a problem": "गड़बड़ी बताएँ", "Skip to content": "सीधे content पर जाएँ",
  Back: "पीछे", Next: "आगे", Forward: "आगे", "Choose one first": "पहले एक चुनें", "Open on YouTube": "YouTube पर खोलें", "(opens in a new tab)": "(नए tab में खुलेगा)", Close: "बंद करें", "What do you want to remember?": "आप क्या याद रखना चाहते हैं?", "One idea, in your own words": "एक बात, अपने शब्दों में", "Your note stays in this browser. The video comes from YouTube.": "आपका note इसी browser में रहता है। Video YouTube से आता है।",
};
export const useShell = () => { const lang = langOf(usePathname()); return { lang, say: (s: string) => (lang === "hi" ? hi[s] ?? s : s) }; };
const KEY = "freeskills-lang";
const remember = (l: string) => { try { localStorage.setItem(KEY, l); } catch {} };

export function Menu() {
  const path = usePathname(), { say, lang } = useShell(), other: Lang = lang === "en" ? "hi" : "en", there = twin(path, other), home = path === "/" || path === "/hi/";
  const swap = there && <Link className="lang-swap" href={there} data-as-is lang={other} hrefLang={other} onClick={() => remember(other)}>{langs.find((l) => l.id === other)!.name}</Link>;
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  if (home) return <div className="lang-home">{swap}</div>;
  return (
    <nav aria-label="Main">
      <Link href="/learn/">{say("Learn")}</Link><Link href="/tech/">{say("Skills")}</Link><Link href="/roles/open-source/">{say("Open source")}</Link><Link href="/jobs/">{say("Jobs")}</Link><Link href="/earn/">{say("Earn")}</Link><Link href="/about/">{say("About")}</Link>{swap}
    </nav>
  );
}
export const Skip = () => <a className="skip" href="#main">{useShell().say("Skip to content")}</a>;
export function Foot() {
  const { say } = useShell();
  return (
    <footer className="site-footer"><div className="wrap">
      <p>{say("FreeSkills is free and open source. Your progress stays in this browser.")}</p>
      <p><Link href="/jobs/">{say("All jobs")}</Link><Link href="/repos/">{say("Repos")}</Link><Link href="/platforms/">{say("Platforms")}</Link><Link href="/about/">{say("About")}</Link><a href={site.repo}>GitHub</a><a href={`${site.repo}/issues/new`}>{say("Report a problem")}</a></p>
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
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (navigator.languages.some((l) => l.toLowerCase().startsWith("hi")) || /^Asia\/(Kolkata|Calcutta)$/.test(zone)) setTo("hi");
    }, path === "/" ? 6500 : 1200);
    return () => clearTimeout(t);
  }, [path]);
  if (!there) return null;
  const l = langs.find((x) => x.id === to)!, close = (keep: string) => { remember(keep); setTo(null); };
  return (
    <aside className="ask-lang" lang={l.id}><p>{l.ask}</p><div><button type="button" className="button small" onClick={() => { close(l.id); router.push(there); }}>{l.yes}</button><button type="button" className="button quiet small" onClick={() => close("en")}>{l.no}</button></div></aside>
  );
}

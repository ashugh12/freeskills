import type { Lang } from "@/lib/lang";

/** The words around every page, so that no page has to carry a whole dictionary for them. */
export const shell: Partial<Record<Lang, Record<string, string>>> = {
  hi: {
    Language: "भाषा",
  Learn: "सीखें", Skills: "Skills", "Open source": "Open source", Jobs: "Jobs", Earn: "कमाएँ", About: "हमारे बारे में",
  "FreeSkills is free and open source. Your progress stays in this browser.": "FreeSkills free है और open source है। आपकी progress इसी browser में रहती है।",
  "All jobs": "सारी jobs", Repos: "Repos", Platforms: "Platforms", "Report a problem": "गड़बड़ी बताएँ", "Skip to content": "सीधे content पर जाएँ",
  Back: "पीछे", Next: "आगे", Forward: "आगे", "Choose one first": "पहले एक चुनें", "Open on YouTube": "YouTube पर खोलें", "(opens in a new tab)": "(नए tab में खुलेगा)", Close: "बंद करें", "What do you want to remember?": "आप क्या याद रखना चाहते हैं?", "One idea, in your own words": "एक बात, अपने शब्दों में", "Your note stays in this browser. The video comes from YouTube.": "आपका note इसी browser में रहता है। Video YouTube से आता है।",
},
};

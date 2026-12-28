/** Ordinary jobs, not only AI work. Each one opens a live search for the same words. */
export const liveSearch = (words: string): [string, string][] => [
  ["LinkedIn", `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(words)}`],
  ["Indeed", `https://www.indeed.com/jobs?q=${encodeURIComponent(words)}`],
  ["Naukri, India", `https://www.naukri.com/${encodeURIComponent(words.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, ""))}-jobs`],
];

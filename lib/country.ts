/** This runs in the browser too, so no lookbehind: older iPhones cannot read it. */
/** Which countries a job's place names. Boards write places in many ways, so this reads names first, then cities, then state codes. */
export type CountryId = "us" | "uk" | "canada" | "india";
export const countries: { id: CountryId; slug: string; name: string; /** As in "jobs in the United States". */ full: string; short: string }[] = [
  { id: "us", slug: "united-states", name: "United States", full: "the United States", short: "the US" },
  { id: "uk", slug: "united-kingdom", name: "United Kingdom", full: "the United Kingdom", short: "the UK" },
  { id: "canada", slug: "canada", name: "Canada", full: "Canada", short: "Canada" },
  { id: "india", slug: "india", name: "India", full: "India", short: "India" },
];
const named: [CountryId, RegExp][] = [
  ["us", /\b(united states|usa|u\.s\.a?|US)\b|\bU\.S\.|\bUNITED STATES\b/],
  ["uk", /\b(united kingdom|great britain|UK|GBR?)\b|\bengland\b|\bscotland\b|\bwales\b|\bnorthern ireland\b/],
  ["canada", /\b(canada|CANADA|CAN)\b/],
  ["india", /\b(india|INDIA|IND)\b/],
];
const indian = /\b(bengaluru|bangalore|hyderabad|mumbai|pune|gurgaon|gurugram|delhi|noida|chennai|kolkata|indore|ahmedabad|mohali|jaipur|kochi)\b/;
const canadian = /\b(toronto|montreal|ottawa|calgary|edmonton|longueuil|waterloo|quebec|ontario|alberta|british columbia|nova scotia|manitoba|saskatchewan)\b|,\s*(ON|BC|QC|AB|NS|MB|SK)\b/;
const states = /(,|^|\s-|;)\s*(AK|AL|AR|AZ|CA|CO|CT|D\.?C\.?|DE|FL|GA|HI|IA|ID|IL|IN|KS|KY|LA|MA|MD|ME|MI|MN|MO|MS|MT|NC|ND|NE|NH|NJ|NM|NV|NY|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VA|VT|WA|WI|WV|WY)\b/;
const american = /\b(new york|nyc|ny office|san francisco|bay area|los angeles|seattle|chicago|boston|austin|palo alto|menlo park|mountain view|santa clara|denver|atlanta|houston|dallas|philadelphia|pittsburgh|minneapolis|washington|california|texas|massachusetts|florida|colorado|arizona|oklahoma|oregon|michigan|ohio|illinois|pennsylvania|virginia|maryland|minnesota|wisconsin|utah|nevada|north carolina|south carolina|tennessee|kentucky|new jersey|connecticut|missouri|hawaii|mississippi|louisiana)\b/;
const british = /\b(london|manchester|edinburgh|glasgow|bristol|leeds|belfast|oxford)\b/;
/** Two letters that are a US state and also a country: "Berlin, DE" is not in Delaware. */
const elsewhere = /\b(tel aviv|haifa|jerusalem|berlin|munich|münchen|hamburg|cologne|frankfurt|bogot[aá]|medell[ií]n|casablanca|rabat|buenos aires|tirana|panama)\b/;

export function countriesOf(place: string): CountryId[] {
  const found = new Set<CountryId>();
  for (const part of place.replace(/new south wales|new england/gi, "").split(/[;|/•]/)) {
    // Country codes only count in capitals: "us" and "can" are also words. Names count in any letters.
    const low = part.toLowerCase(), direct = named.filter(([, x]) => x.test(part) || x.test(low)).map(([id]) => id);
    if (direct.length) direct.forEach((id) => found.add(id));
    else if (indian.test(low)) found.add("india");
    else if (canadian.test(part) || canadian.test(low) || (/\bvancouver\b/.test(low) && !states.test(part))) found.add("canada");
    else if (!elsewhere.test(low) && (states.test(part) || american.test(low))) found.add("us");
    else if (british.test(low)) found.add("uk");
  }
  return [...found];
}

/** One from each country in turn, so nobody meets a list made for somebody else. The newest stay first inside each country. */
export function mixed<T extends { place: string }>(list: T[]): T[] {
  const piles = new Map<string, T[]>([...countries.map((c) => c.id), "other"].map((k) => [k, []])), out: T[] = [];
  for (const j of list) piles.get(countriesOf(j.place)[0] ?? "other")!.push(j);
  for (let i = 0; out.length < list.length; i++) for (const p of piles.values()) if (p[i]) out.push(p[i]);
  return out;
}

import type { MetadataRoute } from "next";
import { modules } from "@/content";
import { tracks } from "@/content/tracks";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/platforms/", "/repos/", "/foundations/", "/project/", "/about/", ...tracks.flatMap((t) => [`/roles/${t.slug}/`, ...t.lessons.map((l) => `/roles/${l.id}/`)]), ...modules.map((m) => `/learn/${m.slug}/`)].map((p) => ({ url: site.url + p }));
}

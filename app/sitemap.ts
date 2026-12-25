import type { MetadataRoute } from "next";
import { modules } from "@/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/project/", "/about/", ...modules.map((m) => `/learn/${m.slug}/`)].map((p) => ({ url: site.url + p }));
}

"use client";
import { useEffect } from "react";
import { site } from "@/lib/site";

/** The other languages are switched off. An old link such as /hi/learn/ opens the English page. */
export function OldLanguage() {
  useEffect(() => { const m = /^\/(?:hi|ja|de|fr|zh)(\/.*)?$/.exec(location.pathname.slice(site.basePath.length)); if (m) location.replace(`${site.basePath}${m[1] ?? "/"}${location.search}${location.hash}`); }, []);
  return null;
}

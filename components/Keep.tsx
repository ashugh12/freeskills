"use client";
import { useEffect } from "react";
import { site } from "@/lib/site";

/** Keeps the site's versioned files on the device, so the next visit opens faster. */
export function Keep() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    const t = setTimeout(() => navigator.serviceWorker.register(`${site.basePath}/keep.js`).catch(() => {}), 3000);
    return () => clearTimeout(t);
  }, []);
  return null;
}

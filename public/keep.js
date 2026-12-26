// Only files under /_next/static/ are kept. Their names change whenever their content does, so an old copy is never wrong.
const BOX = "freeskills-files-1", MOST = 90;
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith("freeskills-files-") && k !== BOX).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.pathname.includes("/_next/static/")) return;
  e.respondWith((async () => {
    const box = await caches.open(BOX), had = await box.match(e.request);
    if (had) return had;
    const r = await fetch(e.request);
    if (r.ok) { await box.put(e.request, r.clone()); const all = await box.keys(); for (const k of all.slice(0, Math.max(0, all.length - MOST))) box.delete(k); }
    return r;
  })());
});

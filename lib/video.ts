/** The player address for a YouTube video or playlist, or null for any other link. */
export function player(link: string): string | null {
  let u: URL; try { u = new URL(link); } catch { return null; }
  const host = u.hostname.replace(/^(www|m)\./, ""), list = u.searchParams.get("list"), id = host === "youtu.be" ? u.pathname.slice(1) : host === "youtube.com" && u.pathname === "/watch" ? u.searchParams.get("v") : null;
  const play = host === "youtube.com" && u.pathname === "/playlist" && list ? "videoseries" : id;
  if (!play || !/^[\w-]+$/.test(play)) return null;
  const q = new URLSearchParams({ autoplay: "1", rel: "0", playsinline: "1" });
  if (list) q.set("list", list);
  const at = parseInt(u.searchParams.get("t") ?? ""); if (at) q.set("start", String(at));
  // The no-cookie player: YouTube is contacted only after somebody asks for the video.
  return `https://www.youtube-nocookie.com/embed/${play}?${q}`;
}

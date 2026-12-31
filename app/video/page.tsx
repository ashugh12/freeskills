import "@fontsource/instrument-serif/400-italic.css";
import "@/app/styles/prompts.css";
import "@/app/styles/video.css";
import type { Metadata } from "next";
import Link from "@/components/Go";
import { VideoStudio } from "@/components/VideoStudio";
import { craft } from "@/content/film-craft";
import { Trail } from "@/lib/seo";
import { shareCard } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Make a short video", description: "Watch a short film, see how each scene is made, change the words and save it as a video with sound. Free, no login, and nothing leaves your browser.", ...shareCard("video"), alternates: { canonical: `${site.url}/video/` } };
export default function Video() {
  return (
    <div className="pl wrap">
      <Trail to={[["Build", "/build/"], ["Design and prompts", "/prompts/"], ["Video", "/video/"]]} />
      <nav className="crumbs" aria-label="You are here"><Link href="/build/">Build</Link><Link href="/prompts/">Design and prompts</Link></nav>
      <h1>Watch it. Then make it yours</h1>
      <p className="lead">A short film, with the making of each scene beside it. Change the words, and save it with sound.</p>
      <VideoStudio />
      <section aria-labelledby="craft"><h2 id="craft">What good short films do</h2><p className="muted">We took five of them apart, frame by frame, and measured.</p><ol className="vs-craft">{craft.map((c) => <li key={c.id}><h3>{c.name}</h3><p>{c.seen}</p><p><b>{c.rule}</b></p></li>)}</ol></section>
      <section aria-labelledby="ask"><h2 id="ask">Or just ask for it</h2><p>Add FreeSkills to Claude, and say what your video is about. It writes the storyboard, checks it and plays the film in the chat.</p><p><Link className="button quiet" href="/connect/">Add it to Claude</Link></p></section>
    </div>
  );
}

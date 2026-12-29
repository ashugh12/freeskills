"use client";
import { useSay } from "@/lib/say";
import { useRef } from "react";
import { CommandLine } from "@/components/AiSkillCard";
import { installLine, installName } from "@/lib/install";
import Link from "@/components/Go";
import { useCopy } from "@/components/CopyBox";

/** The whole skill as one text for any AI chat. It is fetched when somebody comes near the button. */
export function TakeSkill({ url, name, words, what = "the path, the pages to read and the build prompts" }: { url: string; name: string; words: number; what?: string }) {
  const say = useSay();
  const slug = url.split("/").at(-1)!.replace(".md", "");
  const { copy, word } = useCopy(), text = useRef<Promise<string>>(undefined);
  const get = () => (text.current ??= fetch(url).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.text(); }).catch((e) => { text.current = undefined; throw e; }));
  const near = () => { get().catch(() => {}); };
  return (
    <section className="take-skill" aria-label={say("Copy the whole skill")}>
      <div><strong>{say("Take the whole skill to your AI")}</strong><p>{say("{name}: {n} keywords, {what}, in one text.", { name, n: words, what: say(what) })}</p></div>
      <div><button type="button" className="button" onPointerEnter={near} onFocus={near} onClick={() => get().then(copy, () => copy(new URL(url, location.href).href))} aria-live="polite">{word === "Copied" ? say("Copied. Paste it in your chat") : word === "Copy" ? say("Copy this skill") : word}</button><a href={url.replace(/[^/]+$/, `${installName(slug)}.zip`)} download>{say("Download")}</a><Link href="/connect/">{say("Use it in your AI app")}</Link></div>
      <div className="take-cmd"><p>{say("Or install it in Claude Code, Codex or Cursor:")}</p><CommandLine text={installLine(slug)} id={installName(slug)} /></div>
    </section>
  );
}

"use client";
import { useSay } from "@/lib/say";
import { useState, type ReactNode } from "react";

export function useCopy() {
  const [done, setDone] = useState<"" | "yes" | "no">("");
  const copy = async (text: string) => { try { await navigator.clipboard.writeText(text); setDone("yes"); } catch { setDone("no"); } setTimeout(() => setDone(""), 2200); };
  return { copy, word: done === "yes" ? "Copied" : done === "no" ? "Select it to copy" : "Copy" };
}
export function CopyBox({ label, text, children }: { label: string; text: string; children?: ReactNode }) {
  const say = useSay();
  const { copy, word } = useCopy();
  return (
    <figure className="copybox">
      <figcaption>{label}<button type="button" onClick={() => copy(text)} aria-live="polite">{say(word)}</button></figcaption>
      <pre tabIndex={0}>{children ?? text.split(/(\{[^{}\n]{2,60}\})/).map((p, i) => (i % 2 && /^\{[a-z0-9]/i.test(p) && !/[:;<>]/.test(p) ? <mark key={i}>{p}</mark> : p))}</pre>
    </figure>
  );
}

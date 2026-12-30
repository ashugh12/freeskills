"use client";
import { useEffect, useState } from "react";
import Link from "@/components/Go";
import { useDone } from "@/lib/progress";
import { readLeft, type Left } from "@/lib/resume";
import { useSay } from "@/lib/say";

/** One link back to the last page with progress. Shown only when there is some. */
export function Resume({ className = "resume", onShow }: { className?: string; onShow?: () => void }) {
  const say = useSay(), done = useDone(), [left, setLeft] = useState<Left | null>(null);
  useEffect(() => { const t = setTimeout(() => setLeft(readLeft(done)), 0); return () => clearTimeout(t); }, [done]);
  useEffect(() => { if (left) onShow?.(); }, [left, onShow]);
  return left && <Link className={className} href={left.path} title={left.title || undefined}>{say("Continue where you left off")}</Link>;
}

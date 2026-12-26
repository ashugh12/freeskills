"use client";
import { usePathname } from "next/navigation";
import { Jelly } from "@/components/Jelly";

/** The mascot lives at the end of every page. The first page has its own film. */
export function Pet() {
  const path = usePathname();
  if (path === "/") return null;
  return <div className="pet"><Jelly key={path} cast={[{ look: "mascot", at: 0.5, size: 44, tone: "peach" }, { look: "ball", at: 0.4, size: 20, tone: "mint" }, { look: "box", at: 0.6, size: 21, tone: "blue" }, { look: "ball", at: 0.66, size: 13, tone: "butter" }]} /></div>;
}

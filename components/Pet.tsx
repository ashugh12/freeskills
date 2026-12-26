"use client";
import { usePathname } from "next/navigation";
import { Buddies } from "@/components/Buddies";

/** The cube lives at the end of every page. The first page has its own film. */
export function Pet() {
  const path = usePathname();
  if (path === "/") return null;
  return <div className="pet"><p className="his" aria-hidden="true">Throw me off the edge. I come back.</p><Buddies key={path} cast={[{ look: "mascot", at: 0.5, size: 46, color: 0xa89de0 }, { look: "box", at: 0.4, size: 21, color: 0x17171b }, { look: "ball", at: 0.6, size: 19, color: 0xffffff }, { look: "box", at: 0.65, size: 15, color: 0xd9d2f4 }]} /></div>;
}

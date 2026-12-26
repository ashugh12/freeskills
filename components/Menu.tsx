"use client";
import Link from "@/components/Go";
import { usePathname } from "next/navigation";

/** The front page shows only the logo. Every other page has the menu. */
export function Menu() {
  if (usePathname() === "/") return null;
  return (
    <nav aria-label="Main">
      <Link href="/learn/">Learn</Link>
      <Link href="/tech/">Skills</Link>
      <Link href="/roles/open-source/">Open source</Link>
      <Link href="/jobs/">Jobs</Link>
      <Link href="/earn/">Earn</Link>
      <Link href="/about/">About</Link>
    </nav>
  );
}

"use client";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps } from "react";
import { follow, langOf } from "@/lib/lang";

/** A link that loads the next page when someone points at it or touches it, not for every link on the screen. */
export default function Go({ "data-as-is": asIs, ...given }: ComponentProps<typeof NextLink> & { "data-as-is"?: boolean }) {
  const router = useRouter(), lang = langOf(usePathname()), props = asIs ? given : { ...given, href: follow(lang, String(given.href)) };
  const ready = () => { const h = String(props.href); if (h.startsWith("/")) router.prefetch(h.split("#")[0]); };
  return <NextLink {...props} prefetch={false} onPointerEnter={ready} onTouchStart={ready} onFocus={ready} />;
}

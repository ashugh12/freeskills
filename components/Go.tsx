"use client";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

/** A link that loads the next page when someone points at it or touches it, not for every link on the screen. */
export default function Go(props: ComponentProps<typeof NextLink>) {
  const router = useRouter();
  const ready = () => { const h = String(props.href); if (h.startsWith("/")) router.prefetch(h.split("#")[0]); };
  return <NextLink {...props} prefetch={false} onPointerEnter={ready} onTouchStart={ready} onFocus={ready} />;
}

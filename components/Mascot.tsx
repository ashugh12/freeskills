"use client";
import { useState } from "react";
import { Burst } from "@/components/Burst";
import { site } from "@/lib/site";

/** The cube as a small rendered film. Tap it and it jumps. People who prefer less motion get a still picture. */
export function Mascot({ act, cheer }: { act: "hop" | "juggle"; cheer?: number }) {
  const [taps, setTaps] = useState(0), n = taps + (cheer ?? 0), at = `${site.basePath}/icons/mascot-${act}`;
  return (
    <button type="button" className="mascot" data-act={act} onClick={() => setTaps(taps + 1)} aria-label="Make the cube jump">
      {n > 0 && <Burst key={`b${n}`} />}
      <picture key={n} data-jump={n > 0}><source media="(prefers-reduced-motion: reduce)" srcSet={`${at}-still.webp`} /><img src={`${at}.webp`} width={320} height={320} alt="" /></picture>
    </button>
  );
}

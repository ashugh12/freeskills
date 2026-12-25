import type { CSSProperties } from "react";

/** A short burst of logo tiles. Hidden for people who prefer less motion. */
export function Burst() {
  return (
    <span className="burst" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        const reach = 90 + (i % 4) * 34;
        return <i key={i} style={{ "--tx": `${Math.cos(angle) * reach}px`, "--ty": `${Math.sin(angle) * reach}px`, "--r": `${(i % 2 ? 1 : -1) * 160}deg` } as CSSProperties} />;
      })}
    </span>
  );
}

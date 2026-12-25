"use client";
import { useState } from "react";
import type { Key } from "@/content/types";

export function Keys({ keys }: { keys: Key[] }) {
  const [testing, setTesting] = useState(false);
  const [open, setOpen] = useState<string[]>([]);
  return (
    <div className="keys">
      <button type="button" className="text-button" aria-pressed={testing} onClick={() => { setTesting(!testing); setOpen([]); }}>
        {testing ? "Show all meanings" : "Hide the meanings and test yourself"}
      </button>
      <dl>
        {keys.map((k) => {
          const hidden = testing && !open.includes(k.term);
          return (
            <div key={k.term}>
              <dt>{k.term}</dt>
              <dd>{hidden
                ? <button type="button" onClick={() => setOpen([...open, k.term])} aria-label={`Show the meaning of ${k.term}`}>Say it, then tap to check</button>
                : k.def}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

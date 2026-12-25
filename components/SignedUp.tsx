"use client";
import { toggleDone, useDone } from "@/lib/progress";

export function SignedUp({ id, name }: { id: string; name: string }) {
  const key = `platform/${id}`;
  const on = useDone().includes(key);
  return (
    <label className="signed-up">
      <input type="checkbox" checked={on} onChange={() => toggleDone(key)} aria-label={`I have applied to ${name}`} />
      {on ? "Applied" : "Mark as applied"}
    </label>
  );
}

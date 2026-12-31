"use client";
import { useState } from "react";
import { useCopy } from "@/components/CopyBox";
import { countEvent } from "@/lib/count";

/** The code of one part, and the same part as layers for Figma. */
export function PartDo({ id, name, moves, code: has = true }: { id: string; name: string; moves: boolean; /** Some parts are only a picture and a prompt. */ code?: boolean }) {
  const code = useCopy(), figma = useCopy(), [open, setOpen] = useState(false), [note, setNote] = useState("");
  const text = () => document.getElementById("part-code")!.textContent!;
  const draw = async () => {
    try { const { toFigma } = await import("@/lib/figma"), box = document.querySelector<HTMLElement>(".live-big .live-in")!, root = box.shadowRoot!.querySelector<HTMLElement>(".ux")!, zoom = box.style.zoom; box.style.zoom = "1"; let svg = ""; try { svg = toFigma(root, name); } finally { box.style.zoom = zoom; } await figma.copy(svg); setNote("Now press Ctrl + V or Cmd + V in Figma. Shapes and text stay editable. The font is Instrument Sans, free on Google Fonts."); countEvent(`part/${id}/figma`); }
    catch { setNote("That did not work here. Try another browser, or copy the prompt."); }
  };
  return (
    <div className="pt-do">
      {has && <button type="button" className="button quiet" aria-live="polite" onClick={() => { void code.copy(text()); countEvent(`part/${id}/code`); }}>{code.word === "Copy" ? "Copy code" : code.word}</button>}
      {!moves && <button type="button" className="button quiet" aria-live="polite" onClick={() => void draw()}>{figma.word === "Copy" ? (has ? "Copy for Figma" : "Copy the picture for Figma") : figma.word}</button>}
      {has && <button type="button" className="fx-act" aria-expanded={open} aria-controls="part-code" onClick={() => { setOpen(!open); document.getElementById("part-code")!.hidden = open; }}>{open ? "Hide the code" : "See the code"}</button>}
      <p role="status">{note}</p>
    </div>
  );
}

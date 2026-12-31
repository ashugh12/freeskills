"use client";
import { useState } from "react";
import { useCopy } from "@/components/CopyBox";
import { countEvent } from "@/lib/count";

/** The code of one part, and the same part as layers for Figma. */
export function PartDo({ id, name, moves }: { id: string; name: string; moves: boolean }) {
  const code = useCopy(), figma = useCopy(), [open, setOpen] = useState(false), [note, setNote] = useState("");
  const text = () => document.getElementById("part-code")!.textContent!;
  const draw = async () => {
    try { const { toFigma } = await import("@/lib/figma"), root = document.querySelector(".live-big .live-in")!.shadowRoot!.querySelector<HTMLElement>(".ux")!; await figma.copy(toFigma(root, name)); setNote("Now press Ctrl + V or Cmd + V in Figma. Shapes and text stay editable. The font is Instrument Sans, free on Google Fonts."); countEvent(`part/${id}/figma`); }
    catch { setNote("That did not work here. Copy the code instead."); }
  };
  return (
    <div className="pt-do">
      <button type="button" className="button" aria-live="polite" onClick={() => { void code.copy(text()); countEvent(`part/${id}/code`); }}>{code.word === "Copy" ? "Copy code" : code.word}</button>
      {!moves && <button type="button" className="button quiet" aria-live="polite" onClick={() => void draw()}>{figma.word === "Copy" ? "Copy for Figma" : figma.word}</button>}
      <button type="button" className="fx-act" aria-expanded={open} aria-controls="part-code" onClick={() => { setOpen(!open); document.getElementById("part-code")!.hidden = open; }}>{open ? "Hide the code" : "See the code"}</button>
      <p role="status">{note}</p>
    </div>
  );
}

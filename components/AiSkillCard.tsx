"use client";
import { useCopy } from "@/components/CopyBox";
import { countEvent } from "@/lib/count";

/** One line to copy. The whole command is long, so the end is hidden on the screen but always copied. */
export function CommandLine({ text, id }: { text: string; id: string }) {
  const { copy, word } = useCopy();
  return <div className="cmd"><code tabIndex={0}>{text}</code><button type="button" onClick={() => { copy(text); countEvent(`install/${id}`); }} aria-live="polite">{word}</button></div>;
}
type Props = { id: string; title: string; what: string; ask: string; note?: string; command: string; by: string; licence: string; files: number; scripts: number; read: string };
export const AiSkillCard = ({ id, title, what, ask, note, command, by, licence, files, scripts, read }: Props) => (
  <li>
    <h2>{title}</h2><p>{what}</p>
    <CommandLine text={command} id={id} />
    <p className="aik-ask"><b>Then say</b> {ask}</p>
    {note && <p className="aik-note">{note}</p>}
    <p className="aik-by">{id}, by {by}. {licence}. {files} {files === 1 ? "file" : "files"}{scripts > 0 && `, ${scripts} ${scripts === 1 ? "is a script" : "are scripts"}`}. <a href={read} target="_blank" rel="noopener noreferrer">Read it first<span className="sr-only">: {title} (opens in a new tab)</span></a></p>
  </li>
);

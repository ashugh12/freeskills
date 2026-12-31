"use client";
import { useCopy } from "@/components/CopyBox";
import { countEvent } from "@/lib/count";

/** One line to copy. The whole command is long, so the end is hidden on the screen but always copied. */
export function CommandLine({ text, id }: { text: string; id: string }) {
  const { copy, word } = useCopy();
  return <div className="cmd"><code tabIndex={0}>{text}</code><button type="button" onClick={() => { copy(text); countEvent(`install/${id}`); }} aria-live="polite">{word}</button></div>;
}
type Props = { id: string; title: string; what: string; ask: string; note?: string; command: string; by: string; licence: string; files: number; scripts: number; read: string; zip?: string; size?: number; on: string; version: string };
export const AiSkillCard = ({ id, title, what, ask, note, command, by, licence, files, scripts, read, zip, size, on, version }: Props) => (
  <li id={id}>
    <h2>{title}</h2><p>{what}</p>
    <p className="aik-ask"><b>Then say</b> {ask}</p>
    {note && <p className="aik-note">{note}</p>}
    {zip && <p className="aik-get"><a className="button" href={zip} download onClick={() => countEvent(`zip/${id}`)}>Download<span className="sr-only"> {title}</span></a> <span>for the Claude app, {size! < 100_000 ? "very small" : `${(size! / 1e6).toFixed(1)} MB`}</span></p>}
    <details className="aik-more" open={!zip}><summary>For Claude Code, Codex or Cursor</summary><CommandLine text={command} id={id} /></details>
    <details className="aik-more"><summary>Checked by us on {on}</summary><ul>
      <li>With AI help, we looked at its purpose, its programs and what it loads from the internet.</li>
      <li>{scripts ? `It has ${files} files. ${scripts} of them ${scripts === 1 ? "is a script" : "are scripts"} that can run on your computer.` : `${files === 1 ? "It is one text file" : `It has ${files} files`}, without any program.`}</li>
      <li>A scan found no hidden text, no stolen data and no download that runs by itself.</li>
      <li>You get version {version}, the one we scanned, not a later one.</li>
      <li>It is by {by}, {licence}. We are not connected to them.</li>
    </ul><p><a href={read} target="_blank" rel="noopener noreferrer">Read it yourself<span className="sr-only">: {title} (opens in a new tab)</span></a></p></details>
  </li>
);

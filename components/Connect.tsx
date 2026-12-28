"use client";
import { useState } from "react";
import { CopyBox } from "@/components/CopyBox";
import { countEvent } from "@/lib/count";

type App = { id: string; name: string; steps: string[]; copy?: { label: string; text: string }; file?: true };
/** Choose the app, see only its steps. Each command was run with the real program before it was put here. */
export function Connect({ url, file }: { url: string; file: string }) {
  const apps: App[] = [
    { id: "claude", name: "Claude Desktop", file: true, steps: ["Download the file.", "In the Claude app, open Settings, then Extensions.", "Drag the file onto that page and press Install."] },
    { id: "claude-code", name: "Claude Code", copy: { label: "Paste in a terminal", text: `claude mcp add --scope user freeskills -- npx -y ${url}` }, steps: ["Copy the line and run it once.", "Start Claude Code and ask for a skill."] },
    { id: "codex", name: "Codex", copy: { label: "Paste in a terminal", text: `codex mcp add freeskills -- npx -y ${url}` }, steps: ["Copy the line and run it once.", "Start Codex and ask for a skill."] },
    { id: "gemini", name: "Gemini CLI", copy: { label: "Paste in a terminal", text: `gemini mcp add --scope user freeskills npx -y ${url}` }, steps: ["Copy the line and run it once.", "Start Gemini in a folder you trust and ask for a skill."] },
    { id: "other", name: "Another app", copy: { label: "Add to its MCP settings", text: JSON.stringify({ mcpServers: { freeskills: { command: "npx", args: ["-y", url] } } }, null, 2) }, steps: ["Many apps, such as Cursor, read this form. Look for MCP in their settings.", "If it does not start on Windows, use cmd as the command and put /c and npx first in the list."] },
  ];
  const [on, setOn] = useState(apps[0].id), a = apps.find((x) => x.id === on)!;
  return (
    <div className="connect-box">
      <div className="connect-apps" role="group" aria-label="Your app">{apps.map((x) => <button key={x.id} type="button" className="pill" aria-pressed={x.id === on} onClick={() => setOn(x.id)}>{x.name}</button>)}</div>
      <div className="connect-how" key={on}>
        <ol>{a.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        {a.file && <a className="button" href={file} download onClick={() => countEvent("connect/claude")}>Download for Claude</a>}
        {a.copy && <CopyBox label={a.copy.label} text={a.copy.text} />}
        {a.copy && <p className="fine">You need <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer">Node.js</a> 20 or newer.</p>}
      </div>
    </div>
  );
}

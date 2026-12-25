"use client";
import { useState } from "react";

export function Code({ code, label = "Python code sample", plain = false }: { code: string; label?: string; plain?: boolean }) {
  const [status, setStatus] = useState("Copy code");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Copied");
    } catch {
      setStatus("Select the code to copy it");
    }
    setTimeout(() => setStatus("Copy code"), 2000);
  }
  return (
    <div className={plain ? "code plain" : "code"}>
      <button type="button" onClick={copy} aria-live="polite">{status}</button>
      <pre tabIndex={0} aria-label={label}><code>{code.split("\n").map((line, i) => {
        const at = plain ? -1 : line.search(/(^|\s)#/);
        return <span key={i}>{at < 0 ? line : <>{line.slice(0, at)}<i>{line.slice(at)}</i></>}{"\n"}</span>;
      })}</code></pre>
    </div>
  );
}

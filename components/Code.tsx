"use client";
import { useState } from "react";

export function Code({ code }: { code: string }) {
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
    <div className="code">
      <button type="button" onClick={copy} aria-live="polite">{status}</button>
      <pre tabIndex={0} aria-label="Python code sample"><code>{code}</code></pre>
    </div>
  );
}

import { readdirSync, readFileSync, statSync } from "node:fs";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { extname, join } from "node:path";

const types: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".wasm": "application/wasm", ".md": "text/markdown", ".txt": "text/plain" };
const files = (dir: string): string[] => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : [p]; });

/** The built site on this computer, for the checks. The list of files is made first, so a request can only ever choose from that list. */
export async function serveOut(): Promise<{ server: Server; at: string }> {
  const known = new Map<string, string>();
  for (const f of files("out")) { const p = `/${f.slice("out/".length)}`; known.set(p, f); if (p.endsWith("/index.html")) known.set(p.slice(0, -"index.html".length), f); }
  const server = createServer((q, r) => {
    const f = known.get(decodeURIComponent((q.url ?? "/").split("?")[0]));
    if (!f) { r.statusCode = 404; r.end(); return; }
    r.setHeader("content-type", types[extname(f)] ?? "application/octet-stream"); r.end(readFileSync(f));
  });
  await new Promise<void>((go) => server.listen(0, "127.0.0.1", go));
  return { server, at: `http://127.0.0.1:${(server.address() as AddressInfo).port}` };
}

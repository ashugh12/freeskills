import { createMcpHandler } from "@modelcontextprotocol/server";
import { version as VERSION } from "./package.json";
import { freeskills } from "./server";

/** The same server at a web address, for apps that cannot run anything themselves. It keeps no data and asks for no login. */
const open = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "GET, POST, DELETE, OPTIONS", "access-control-expose-headers": "mcp-session-id, mcp-protocol-version" };
let handler: ReturnType<typeof createMcpHandler> | undefined;
export default {
  async fetch(request: Request, env: { SITE?: string; ASSETS: { fetch(r: Request): Promise<Response> } }): Promise<Response> {
    const site = env.SITE ?? "https://thefreeskills.com";
    // Everything else is the website. Its files are served before this code runs, so only a wrong address comes here.
    if (new URL(request.url).pathname !== "/mcp") return env.ASSETS.fetch(request);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: open });
    handler ??= createMcpHandler(freeskills(site, VERSION));
    const answer = await handler.fetch(request), headers = new Headers(answer.headers);
    for (const [k, v] of Object.entries(open)) headers.set(k, v);
    return new Response(answer.body, { status: answer.status, headers });
  },
};

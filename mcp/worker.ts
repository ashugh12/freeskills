import { createMcpHandler } from "@modelcontextprotocol/server";
import { version as VERSION } from "./package.json";
import { freeskills } from "./server";

/** The same server at a web address, for apps that cannot run anything themselves. It keeps no data and asks for no login. */
const open = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "GET, POST, DELETE, OPTIONS", "access-control-expose-headers": "mcp-session-id, mcp-protocol-version" };
let handler: ReturnType<typeof createMcpHandler> | undefined;
export default {
  async fetch(request: Request, env: { SITE?: string }): Promise<Response> {
    const site = env.SITE ?? "https://thefreeskills.com";
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: open });
    if (new URL(request.url).pathname !== "/mcp") return Response.redirect(`${site}/connect/`, 302);
    handler ??= createMcpHandler(freeskills(site, VERSION));
    const answer = await handler.fetch(request), headers = new Headers(answer.headers);
    for (const [k, v] of Object.entries(open)) headers.set(k, v);
    return new Response(answer.body, { status: answer.status, headers });
  },
};

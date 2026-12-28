import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { freeskills } from "./server";

declare const VERSION: string;
serveStdio(freeskills((process.env.FREESKILLS_SITE ?? "https://thefreeskills.com").replace(/\/$/, ""), VERSION), { onerror: (e) => console.error(e.message) });

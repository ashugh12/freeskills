/** Puts the small database for "Try SQL" where the browser can load it. It is fetched only when somebody opens that part. */
import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("public/sql", { recursive: true });
for (const [from, to] of [["dist/worker.sql-wasm.js", "worker.js"], ["dist/sql-wasm.wasm", "sql-wasm.wasm"], ["LICENSE", "LICENSE.txt"]]) copyFileSync(`node_modules/sql.js/${from}`, `public/sql/${to}`);

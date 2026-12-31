import { check } from "./check";
import { slotAt } from "./film";
import { createPlayer, type Player } from "./player";
import { pack } from "./link";
import { moduleOf } from "./scenes";
import type { FilmPlan } from "./types";

/** The film inside a chat. The app that shows it sends the storyboard here. It talks the open MCP Apps protocol, and loads nothing from anywhere. */
declare const SITE: string;
const $ = (q: string) => document.querySelector<HTMLElement>(q)!, waits = new Map<number, (r: unknown) => void>(); let n = 0, player: Player | null = null, plan: FilmPlan | null = null;
const send = (m: object) => parent.postMessage({ jsonrpc: "2.0", ...m }, "*"), ask = (method: string, params: object) => new Promise<unknown>((r) => { const id = ++n; waits.set(id, r); send({ id, method, params }); });
const grow = () => send({ method: "ui/notifications/size-changed", params: { width: document.documentElement.clientWidth, height: Math.ceil($("main").getBoundingClientRect().height) } });
const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
function open(raw: unknown) {
  const v = check(raw); if (!v.plan) { $("#say").textContent = "The storyboard is not ready yet."; return grow(); } plan = v.plan; const c = $("canvas") as HTMLCanvasElement, bar = $("#bar") as HTMLInputElement, b = $("#play"); document.body.dataset.shape = plan.shape;
  const tell = (sec: number, on: boolean) => { const f = player?.film; if (!f) return; bar.max = String(f.seconds); bar.value = String(sec); bar.setAttribute("aria-valuetext", `${time(sec)} of ${time(f.seconds)}`); $("#time").textContent = `${time(sec)} / ${time(f.seconds)}`; b.dataset.on = String(on); b.setAttribute("aria-label", on ? "Pause" : "Play"); document.body.dataset.on = String(on); const s = slotAt(f, sec), m = moduleOf(s.scene.use)!; if ($("#name").textContent !== m.name) { $("#name").textContent = m.name; $("#how").textContent = m.how[0]; } };
  if (player) player.load(plan, 0); else player = createPlayer(c, plan, tell); c.setAttribute("aria-label", `Film: ${plan.title}`); $("#say").textContent = ""; $("main").hidden = false; void document.fonts.ready.then(() => { player!.seek(Math.min(1.6, player!.film.seconds / 3)); grow(); }); (window as unknown as { film: Player }).film = player;
}
addEventListener("message", (e: MessageEvent) => {
  if (e.source !== parent) return; const m = e.data as { jsonrpc?: string; id?: number; method?: string; params?: { arguments?: unknown; structuredContent?: { plan?: unknown } }; result?: unknown; error?: unknown }; if (m?.jsonrpc !== "2.0") return;
  if (m.id !== undefined && !m.method) { waits.get(m.id)?.(m.result ?? null); waits.delete(m.id); return; }
  if (m.method === "ui/notifications/tool-result" && m.params?.structuredContent?.plan) open(m.params.structuredContent.plan);
  else if (m.method === "ui/resource-teardown") { player?.close(); send({ id: m.id, result: {} }); } else if (m.method === "ping") send({ id: m.id, result: {} });
});
$("#play").onclick = () => (player?.playing() ? player.pause() : player?.play()); $("canvas").onclick = () => $("#play").click(); ($("#bar") as HTMLInputElement).oninput = (e) => player?.seek(Number((e.target as HTMLInputElement).value));
$("#save").onclick = async () => { if (!plan) return; const url = `${SITE}/video/#p=${await pack(plan)}`; if ((await ask("ui/open-link", { url })) === null) window.open(url, "_blank", "noopener"); };
new ResizeObserver(grow).observe($("main"));
void ask("ui/initialize", { appInfo: { name: "freeskills-film", version: "1.0.0" }, appCapabilities: {}, protocolVersion: "2026-01-26" }).then(() => send({ method: "ui/notifications/initialized", params: {} }));

/** The small design kit of the UX library. A piece is written with these classes, and its copied code brings only the rules it uses. */
export type Piece = { id: string; group: string; name: string; /** What it is, in one short line. */ line: string; /** When to use it. */ use: string; /** What it does, exactly. This goes into the prompt. */ does: string; html: string; css?: string; /** The body of a function that gets `root`. */ js?: string };
export const tokens: [string, string][] = [["ink", "#17171b"], ["soft", "#5c5d68"], ["line", "#dcd9e8"], ["pale", "#f3f1fb"], ["tint", "#dfdaf4"], ["mid", "#b9afe6"], ["main", "#6558ad"], ["ok", "#1f7a53"], ["bad", "#b3372b"], ["card", "#ffffff"]];
/** [class, rules]. "&" stands for the class itself. */
export const rules: [string, string][] = [
  ["btn", "&{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 18px;border:1.5px solid var(--ink);border-radius:12px;background:var(--ink);color:#fff;font-family:inherit;font-weight:600;font-size:16px;line-height:1.2;text-decoration:none;cursor:pointer;transition:transform .15s,background-color .15s}&:hover{background:#33323c}&:active{transform:scale(.97)}&:disabled{opacity:.45;cursor:default}"],
  ["main", "&{background:var(--main);border-color:var(--main)}&:hover{background:#574b99}"],
  ["plain", "&{background:var(--card);color:var(--ink);border-color:#b7b3c6}&:hover{background:var(--pale)}"],
  ["bare", "&{background:none;color:var(--ink);border-color:transparent}&:hover{background:var(--pale)}"],
  ["bad", "&{background:var(--bad);border-color:var(--bad)}&:hover{background:#962c22}"],
  ["wide", "&{width:100%}"],
  ["ib", "&{display:inline-grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:12px;background:none;color:var(--ink);cursor:pointer;flex:none}&:hover{background:var(--pale)}"],
  ["ic", "&{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}"],
  ["card", "&{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px}"],
  ["flush", "&{padding:0;overflow:hidden}"],
  ["float", "&{box-shadow:0 12px 32px rgb(45 38 95/.16)}"],
  ["row", "&{display:flex;align-items:center;gap:12px}"],
  ["col", "&{display:grid;gap:12px}"],
  ["tight", "&{gap:4px}"],
  ["apart", "&{justify-content:space-between}"],
  ["wrap", "&{flex-wrap:wrap;gap:8px}"],
  ["grow", "&{flex:1;min-width:0}"],
  ["t", "&{margin:0;font-size:19px;font-weight:600;line-height:1.25;letter-spacing:-.02em}"],
  ["b", "&{margin:0;font-weight:600}"],
  ["s", "&{margin:0;color:var(--soft);font-size:15px;line-height:1.45}"],
  ["n", "&{font-variant-numeric:tabular-nums}"],
  ["big", "&{margin:0;font-size:38px;font-weight:600;line-height:1.05;letter-spacing:-.04em}"],
  ["f", "&{display:grid;gap:5px;font-size:15px;font-weight:600}"],
  ["in", "&{width:100%;min-height:46px;padding:0 13px;border:1.5px solid #8b8d98;border-radius:11px;background:var(--card);color:var(--ink);font-family:inherit;font-weight:400;font-size:16px;line-height:1.4}&::placeholder{color:#6a6b75}"],
  ["tag", "&{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:0 11px;border-radius:9px;background:var(--tint);font-size:14.5px;font-weight:600}"],
  ["pick", "&{min-height:44px;padding:0 15px;border:1.5px solid #b7b3c6;border-radius:12px;background:var(--card);color:var(--ink);font-family:inherit;font-weight:600;font-size:15.5px;line-height:1;cursor:pointer}&:hover{background:var(--pale)}&[aria-pressed=true],&[aria-selected=true],&[aria-current]{background:var(--ink);border-color:var(--ink);color:#fff}&:disabled{opacity:.4;text-decoration:line-through;cursor:default}"],
  ["list", "&{list-style:none;margin:0;padding:0}&>li{padding:12px 0;border-top:1px solid var(--line)}&>li:first-child{border-top:0;padding-top:0}&>li:last-child{padding-bottom:0}"],
  ["face", "&{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;flex:none;background:var(--tint);color:var(--ink);font-weight:600;font-size:15px}"],
  ["pic", "&{display:block;width:100%;background:var(--tint)}"],
  ["track", "&{height:10px;border-radius:9px;background:var(--tint);overflow:hidden}&>i{display:block;height:100%;border-radius:9px;background:var(--main);transform-origin:left}"],
  ["link", "&{color:var(--ink);font-weight:600;text-underline-offset:4px}"],
  ["sr", "&{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}"],
];
export const base = `.ux{color:var(--ink);font-family:"Instrument Sans Variable","Instrument Sans",system-ui,sans-serif;font-size:16px;line-height:1.45;text-align:left}.ux *,.ux *::before{box-sizing:border-box}.ux :focus-visible{outline:3px solid var(--main);outline-offset:2px}`;
export const calm = "@media (prefers-reduced-motion:reduce){.ux *{animation:none!important;transition:none!important}}";

const paths = {
  check: "M5 12.5l4.5 4.5L19 7.5", x: "M6 6l12 12M18 6L6 18", plus: "M12 5v14M5 12h14", minus: "M5 12h14", down: "M6 9l6 6 6-6", right: "M9 6l6 6-6 6", left: "M15 6l-6 6 6 6", search: "M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4", heart: "M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0112 7.5 4.2 4.2 0 0119.5 10c0 5.4-7.5 10-7.5 10z", copy: "M9 9h10v11H9zM5 15V4h10", trash: "M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13", edit: "M4 20l1-5L16 4l4 4L9 19z", share: "M12 15V4M8 8l4-4 4 4M5 13v7h14v-7", more: "M6 12h.01M12 12h.01M18 12h.01", home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z", user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20.5c1-4 4-5.5 7.5-5.5s6.5 1.5 7.5 5.5", bell: "M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4", mail: "M3.5 6h17v12h-17zM4 7l8 6 8-6", calendar: "M4 6h16v14H4zM4 10h16M8 3.5V7M16 3.5V7", clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7.5V12l3 2", pin: "M12 21s-7-6-7-11.5a7 7 0 0114 0C19 15 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z", file: "M6 3.5h8l4 4V20.5H6zM14 3.5V8h4", up: "M12 19V5M6 11l6-6 6 6", mic: "M12 15a3.5 3.5 0 003.5-3.5v-5a3.5 3.5 0 00-7 0v5A3.5 3.5 0 0012 15zM5.5 11.5a6.5 6.5 0 0013 0M12 18v3", eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 14.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z", star: "M12 3.5l2.600 5.4 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900-4.300-4.100 5.900-.8z", bag: "M5 8h14l-1 12.5H6zM9 10V7a3 3 0 016 0v3", card: "M3 6h18v12.5H3zM3 10.5h18", play: "M8 5l11 7-11 7z", pause: "M8 5v14M16 5v14", bolt: "M13 3L5 14h6l-1 7 8-11h-6z", refresh: "M19.5 12a7.5 7.5 0 11-2.3-5.4M19.5 3.5V8H15", info: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v5M12 8h.01", alert: "M12 4l9 16H3zM12 10v4.5M12 17.5h.01", grip: "M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01", list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01", chart: "M5 20v-7M12 20V5M19 20v-10", folder: "M3.5 6h6l2 2.5h9V19h-17z", lock: "M6 11h12v9.5H6zM8.5 11V8a3.5 3.5 0 017 0v3", truck: "M3 7h11v9H3zM14 10.5h4l3 3V16h-7M7.5 19a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6zM17 19a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6z", up2: "M7 11v9H4v-9zM7 11l4-7.5c1.5 0 2.5 1 2.5 2.5V9.5h5.5l-1.5 9L16 20H7", spark: "M12 3.5l1.900 6.600 6.600 1.900-6.600 1.900L12 20.5l-1.900-6.600L3.5 12l6.600-1.900z", menu: "M4 7h16M4 12h16M4 17h16", stop: "M7 7h10v10H7z",
};
export type Icon = keyof typeof paths;
export const i = (n: Icon) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
/** Drawn stand-ins for photos, in the colours of the kit. */
export const pic = (k: "hills" | "sea" | "cup" | "plant" | "town" | "road", h = 130) => `<svg class="pic" viewBox="0 0 320 ${h}" height="${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${{ hills: "Hills with a sun", sea: "Sun over the sea", cup: "A cup of tea", plant: "A plant", town: "A small town", road: "A road" }[k]}">${{
  hills: `<rect width="320" height="${h}" fill="#dfdaf4"/><circle cx="224" cy="${h * 0.36}" r="${h * 0.15}" fill="#fff"/><path d="M0 ${h * 0.62}Q80 ${h * 0.38} 160 ${h * 0.6}T320 ${h * 0.56}V${h}H0z" fill="#b9afe6"/><path d="M0 ${h * 0.8}Q90 ${h * 0.6} 180 ${h * 0.8}T320 ${h * 0.74}V${h}H0z" fill="#6558ad"/>`,
  sea: `<rect width="320" height="${h}" fill="#b9afe6"/><circle cx="160" cy="${h * 0.55}" r="${h * 0.24}" fill="#fff"/><path d="M0 ${h * 0.58}h320V${h}H0z" fill="#8f83cc"/><path d="M0 ${h * 0.78}h320V${h}H0z" fill="#6558ad"/>`,
  cup: `<rect width="320" height="${h}" fill="#dfdaf4"/><circle cx="160" cy="${h / 2}" r="${h * 0.38}" fill="#fff"/><circle cx="160" cy="${h / 2}" r="${h * 0.28}" fill="#6558ad"/><path d="M${160 + h * 0.34} ${h / 2}h${h * 0.18}" stroke="#fff" stroke-width="${h * 0.1}" stroke-linecap="round"/>`,
  plant: `<rect width="320" height="${h}" fill="#dfdaf4"/>${[-50, -25, 0, 25, 50].map((a, n) => `<ellipse cx="160" cy="${h * 0.42}" rx="${h * 0.08}" ry="${h * 0.3}" fill="${n % 2 ? "#6558ad" : "#8f83cc"}" transform="rotate(${a} 160 ${h * 0.75})"/>`).join("")}<path d="M${160 - h * 0.17} ${h * 0.72}h${h * 0.34}l-${h * 0.05} ${h * 0.28}h-${h * 0.24}z" fill="#fff"/>`,
  town: `<rect width="320" height="${h}" fill="#dfdaf4"/>${[0.5, 0.72, 0.42, 0.66, 0.54].map((q, n) => `<rect x="${n * 64}" y="${h * (1 - q)}" width="65" height="${h * q}" fill="${["#b9afe6", "#8f83cc", "#6558ad"][n % 3]}"/><rect x="${n * 64 + 14}" y="${h * (1 - q) + 14}" width="10" height="13" fill="#fff"/><rect x="${n * 64 + 38}" y="${h * (1 - q) + 14}" width="10" height="13" fill="#fff"/>`).join("")}`,
  road: `<rect width="320" height="${h}" fill="#b9afe6"/><path d="M0 ${h * 0.45}h320V${h}H0z" fill="#8f83cc"/><circle cx="160" cy="${h * 0.45}" r="${h * 0.14}" fill="#fff"/><path d="M154 ${h * 0.45}h12L250 ${h}H70z" fill="#17171b"/><path d="M160 ${h * 0.6}v${h * 0.1}M160 ${h * 0.8}v${h * 0.16}" stroke="#fff" stroke-width="4"/>`,
}[k]}</svg>`;

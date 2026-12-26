/** A small soft-body world. Every body is a ring of points that remembers its shape and is pulled back to it (shape matching, Müller 2005). */
export type Look = "mascot" | "ball" | "box" | "drop";
type P = { x: number; y: number; px: number; py: number };
export type Box = { x: number; y: number; w: number; h: number };
const G = 2100, STEP = 1 / 120;

export class Soft {
  pts: P[] = []; rest: { x: number; y: number }[] = []; arms: P[][] = [];
  x = 0; y = 0; a = 0; sx = 1; sy = 1; squash = 0; held = false; ground = false; blink = 0; joy = 0; wait = 1.2 + Math.random() * 2;
  constructor(public look: Look, public r: number, x: number, y: number, public fill: string, public deep: string) {
    const n = look === "mascot" ? 24 : 16, e = look === "mascot" ? 4.2 : look === "box" ? 6 : 2;
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), k = r / (Math.abs(c) ** e + Math.abs(s) ** e) ** (1 / e), tall = look === "drop" ? (s < 0 ? 1.25 : 0.9) : 1;
      this.rest.push({ x: c * k, y: s * k * tall }); this.pts.push({ x: x + c * k, y: y + s * k * tall, px: x + c * k, py: y + s * k * tall });
    }
    this.x = x; this.y = y;
    if (this.person) this.arms = [-1, 1].map((q) => [0, 1, 2].map((i) => ({ x: x + q * r * (1 + i * 0.3), y: y + i * r * 0.2, px: x + q * r * (1 + i * 0.3), py: y + i * r * 0.2 })));
  }
  get person() { return this.look === "mascot"; }
  get leg() { return this.person ? this.r * 0.36 : 0; }
  push(vx: number, vy: number) { for (const p of this.pts) { p.px = p.x - vx * STEP; p.py = p.y - vy * STEP; } }
  /** `room` is the free height above the head, so a jump never leaves the picture. */
  hop(vx = 0, power = 1, room = 1e4) { if (this.squash) return; this.squash = 0.2; setTimeout(() => { this.squash = 0; this.push(vx, -Math.sqrt(2 * G * Math.max(8, Math.min(room, this.r * 2.1 * power * power)))); }, 170); }
  speed() { const p = this.pts[0]; return Math.hypot(p.x - p.px, p.y - p.py) / STEP; }
}

const inside = (x: number, y: number, b: Soft) => { let r = false; for (let i = 0, j = b.pts.length - 1; i < b.pts.length; j = i++) { const p = b.pts[i], q = b.pts[j]; if (p.y > y !== q.y > y && x < ((q.x - p.x) * (y - p.y)) / (q.y - p.y) + p.x) r = !r; } return r; };

export class World {
  bodies: Soft[] = []; solids: Box[] = []; w = 1; h = 1; hand: { b: Soft; x: number; y: number } | null = null; private left = 0;
  hit(x: number, y: number) { return [...this.bodies].reverse().find((b) => inside(x, y, b) || Math.hypot(x - b.x, y - b.y) < Math.max(b.r, 24)); }
  run(dt: number) { this.left = Math.min(this.left + dt, 0.05); while (this.left >= STEP) { this.left -= STEP; this.step(); } }
  private step() {
    for (const b of this.bodies) {
      for (const p of b.pts) { const vx = (p.x - p.px) * 0.9985, vy = (p.y - p.py) * 0.9985; p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + G * STEP * STEP; }
      if (this.hand?.b === b) { const k = 0.05; for (const p of b.pts) { const near = 1 / (1 + (Math.hypot(p.x - this.hand.x, p.y - this.hand.y) / b.r) ** 2); p.x += (this.hand.x - b.x) * k * (0.5 + near); p.y += (this.hand.y - b.y) * k * (0.5 + near); p.px += (p.x - p.px) * 0.09; p.py += (p.y - p.py) * 0.09; } }
      this.shape(b);
    }
    for (let i = 0; i < this.bodies.length; i++) for (let j = 0; j < this.bodies.length; j++) if (i !== j) this.touch(this.bodies[i], this.bodies[j]);
    for (const b of this.bodies) { this.walls(b); if (b.person) this.swing(b); }
  }
  /** Find where the body is and how it is turned, then pull every point towards its own place. */
  private shape(b: Soft) {
    const n = b.pts.length; let x = 0, y = 0; for (const p of b.pts) { x += p.x; y += p.y; } x /= n; y /= n;
    let c = 0, s = 0; b.pts.forEach((p, i) => { const q = b.rest[i]; c += (p.x - x) * q.x + (p.y - y) * q.y; s += (p.y - y) * q.x - (p.x - x) * q.y; });
    const a = Math.atan2(s, c), up = b.person && !b.held ? a * 0.965 : a, cos = Math.cos(up), sin = Math.sin(up), fx = b.squash ? 1.2 : 1, fy = b.squash ? 0.72 : 1, k = b.person ? 0.07 : 0.11;
    let wx = 0, wy = 0, rx = 0, ry = 0;
    b.pts.forEach((p, i) => {
      const q = b.rest[i], gx = q.x * fx, gy = q.y * fy + (b.squash ? b.r * 0.26 : 0);
      const lx = (p.x - x) * cos + (p.y - y) * sin, ly = (p.y - y) * cos - (p.x - x) * sin; wx += Math.abs(lx); wy += Math.abs(ly); rx += Math.abs(q.x); ry += Math.abs(q.y);
      p.x += (x + gx * cos - gy * sin - p.x) * k; p.y += (y + gx * sin + gy * cos - p.y) * k;
    });
    b.x = x; b.y = y; b.a = up; b.sx = wx / rx; b.sy = wy / ry;
  }
  private touch(a: Soft, b: Soft) {
    if (Math.hypot(a.x - b.x, a.y - b.y) > (a.r + b.r) * 1.5) return;
    for (const p of a.pts) {
      if (!inside(p.x, p.y, b)) continue;
      let best = 1e9, bx = 0, by = 0, e = 0;
      for (let i = 0; i < b.pts.length; i++) { const q = b.pts[i], o = b.pts[(i + 1) % b.pts.length], dx = o.x - q.x, dy = o.y - q.y, t = Math.max(0, Math.min(1, ((p.x - q.x) * dx + (p.y - q.y) * dy) / (dx * dx + dy * dy || 1))), x = q.x + dx * t, y = q.y + dy * t, d = Math.hypot(p.x - x, p.y - y); if (d < best) { best = d; bx = x; by = y; e = i; } }
      const m = (b.r * b.r) / (a.r * a.r + b.r * b.r), dx = bx - p.x, dy = by - p.y; p.x += dx * m; p.y += dy * m;
      for (const q of [b.pts[e], b.pts[(e + 1) % b.pts.length]]) { q.x -= dx * (1 - m); q.y -= dy * (1 - m); }
    }
  }
  private walls(b: Soft) {
    const stand = !b.held && Math.abs(b.a) < 0.7 ? b.leg : 0; let low = false;
    const rub = (p: P) => { p.px += (p.x - p.px) * 0.16; };
    for (const p of b.pts) {
      if (p.y > this.h - stand) { p.y = this.h - stand; rub(p); low = true; }
      if (p.y < 0 && p.py >= 0) p.y = 0; if (p.x < 0) p.x = 0; else if (p.x > this.w) p.x = this.w;
      for (const s of this.solids) {
        const top = s.y - stand; if (p.x <= s.x || p.x >= s.x + s.w || p.y <= top || p.y >= s.y + s.h) continue;
        const u = p.y - top, d = s.y + s.h - p.y, l = p.x - s.x, r = s.x + s.w - p.x, m = Math.min(u, d, l, r);
        if (m === u) { p.y = top; rub(p); low = true; } else if (m === d) p.y = s.y + s.h; else if (m === l) p.x = s.x; else p.x = s.x + s.w;
      }
    }
    b.ground = low;
  }
  /** Arms are short ropes, so they trail and swing. */
  private swing(b: Soft) {
    b.arms.forEach((arm, i) => {
      const q = i ? 1 : -1, cos = Math.cos(b.a), sin = Math.sin(b.a), sx = q * b.r * 0.93 * b.sx, sy = b.r * 0.12, len = b.r * 0.36, up = b.joy > 0 || b.held;
      arm.forEach((p, k) => { if (!k) { p.x = b.x + sx * cos - sy * sin; p.y = b.y + sx * sin + sy * cos; return; } const vx = (p.x - p.px) * 0.985, vy = (p.y - p.py) * 0.985; p.px = p.x; p.py = p.y; p.x += vx + q * 0.012; p.y += vy + (up ? -1.5 : 0.9) * G * STEP * STEP; });
      for (let t = 0; t < 4; t++) for (let k = 1; k < 3; k++) { const p = arm[k], o = arm[k - 1], dx = p.x - o.x, dy = p.y - o.y, d = Math.hypot(dx, dy) || 1, f = (d - len) / d; if (k === 1) { p.x -= dx * f; p.y -= dy * f; } else { p.x -= dx * f * 0.5; p.y -= dy * f * 0.5; o.x += dx * f * 0.5; o.y += dy * f * 0.5; } }
    });
  }
}

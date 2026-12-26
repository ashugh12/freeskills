/* Real text with weight. Letters jump up behind the cube, and can be pushed. */
type Letter = { el: HTMLElement; x: number; y: number; r: number; vx: number; vy: number; vr: number; hx: number; hy: number; line: number; still: boolean; hidden: boolean };
export type Letters = { measure(): void; hide(): void; settle(): void; step(dt: number): void; trace(line: number, x: number, right: boolean): void; push(x: number, y: number, dx: number, dy: number): void; shock(x: number, y: number, power: number): void };

export function createLetters(root: HTMLElement): Letters {
  const all: Letter[] = [...root.querySelectorAll<HTMLElement>("[data-l]")].map((el) => ({ el, x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, hx: 0, hy: 0, line: Number(el.dataset.l), still: true, hidden: false }));
  const paint = (l: Letter) => { l.el.style.transform = l.still ? "" : `translate(${l.x.toFixed(1)}px, ${l.y.toFixed(1)}px) rotate(${l.r.toFixed(1)}deg)`; };
  const measure = () => {
    const base = root.getBoundingClientRect();
    // offsetLeft ignores the transform, so this is always the resting place.
    all.forEach((l) => { const p = l.el.offsetParent as HTMLElement, q = p.getBoundingClientRect(); l.hx = q.left - base.left + l.el.offsetLeft + l.el.offsetWidth / 2; l.hy = q.top - base.top + l.el.offsetTop + l.el.offsetHeight / 2; });
  };
  const show = (l: Letter) => { l.hidden = false; l.el.style.color = ""; };
  measure();
  return {
    measure,
    hide: () => all.forEach((l) => { Object.assign(l, { x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, still: true, hidden: true }); l.el.style.color = "var(--pale)"; paint(l); }),
    settle: () => all.forEach((l) => { Object.assign(l, { x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, still: true }); show(l); paint(l); }),
    trace: (line, x, right) => all.forEach((l) => {
      if (!l.hidden || l.line > line || (l.line === line && (right ? l.hx > x : l.hx < x))) return;
      show(l); Object.assign(l, { y: 10, vy: -430, r: right ? -9 : 9, vx: right ? 60 : -60, still: false });
    }),
    push: (x, y, dx, dy) => all.forEach((l) => {
      if (l.hidden) return;
      const ex = l.hx + l.x - x, ey = l.hy + l.y - y, far = Math.hypot(ex, ey), near = 1 - far / 80;
      if (near <= 0) return;
      l.vx += (dx * 9 + (ex / (far || 1)) * 60) * near; l.vy += (dy * 9 + (ey / (far || 1)) * 60) * near; l.vr += dx * 14 * near; l.still = false;
    }),
    shock: (x, y, power) => all.forEach((l) => {
      if (l.hidden) return;
      const near = 1 - Math.hypot(l.hx - x, l.hy - y) / 900;
      if (near <= 0) return;
      l.vy -= 330 * power * near * near; l.vr += Math.sin(l.hx) * 260 * power * near * near; l.still = false;
    }),
    step: (dt) => {
      for (const l of all) {
        if (l.still) continue;
        for (let left = dt; left > 0; left -= 1 / 120) {
          const h = Math.min(left, 1 / 120);
          l.vx += (-l.x * 210 - l.vx * 15) * h; l.vy += (-l.y * 210 - l.vy * 15) * h; l.vr += (-l.r * 190 - l.vr * 13) * h;
          l.x += l.vx * h; l.y += l.vy * h; l.r += l.vr * h;
        }
        if (Math.abs(l.x) + Math.abs(l.y) + Math.abs(l.r) < 0.12 && Math.abs(l.vx) + Math.abs(l.vy) + Math.abs(l.vr) < 3) { l.still = true; l.x = l.y = l.r = 0; }
        paint(l);
      }
    },
  };
}

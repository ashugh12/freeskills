/* Real text with weight. Each letter falls, bounces on its line, and can be pushed. */
type Letter = { el: HTMLElement; x: number; y: number; r: number; vx: number; vy: number; vr: number; wait: number; falling: boolean; hx: number; hy: number; line: number; still: boolean };
export type Letters = { measure(): void; drop(at: number[]): void; settle(): void; step(dt: number, t: number): void; push(x: number, y: number, dx: number, dy: number): void; shock(x: number, y: number, power: number): void };

const G = 3600;
export function createLetters(root: HTMLElement, landed: (n: number) => void): Letters {
  const all: Letter[] = [...root.querySelectorAll<HTMLElement>("[data-l]")].map((el) => ({ el, x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, wait: 0, falling: false, hx: 0, hy: 0, line: Number(el.dataset.l), still: false }));
  const paint = (l: Letter) => { l.el.style.transform = l.still ? "" : `translate(${l.x.toFixed(1)}px, ${l.y.toFixed(1)}px) rotate(${l.r.toFixed(1)}deg)`; };
  const measure = () => {
    const base = root.getBoundingClientRect();
    // offsetLeft ignores the transform, so this is always the resting place.
    all.forEach((l) => { const p = l.el.offsetParent as HTMLElement, q = p.getBoundingClientRect(); l.hx = q.left - base.left + l.el.offsetLeft + l.el.offsetWidth / 2; l.hy = q.top - base.top + l.el.offsetTop + l.el.offsetHeight / 2; });
  };
  measure();
  return {
    measure,
    drop: (at) => {
      const count: number[] = [];
      all.forEach((l) => {
        const j = (count[l.line] = (count[l.line] ?? -1) + 1), d = 0.42 + (j % 3) * 0.03;
        Object.assign(l, { x: Math.sin(j * 7 + l.line) * 26, y: (-G * d * d) / 2, r: Math.sin(j * 5 + l.line * 3) * 70, vx: 0, vy: 0, vr: 0, wait: at[l.line] - 0.4 + j * 0.022, falling: true, still: false });
        l.el.style.opacity = "0"; paint(l);
      });
    },
    settle: () => all.forEach((l) => { Object.assign(l, { x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, falling: false, still: true }); l.el.style.opacity = "1"; paint(l); }),
    push: (x, y, dx, dy) => all.forEach((l) => {
      if (l.falling) return;
      const ex = l.hx + l.x - x, ey = l.hy + l.y - y, far = Math.hypot(ex, ey), near = 1 - far / 80;
      if (near <= 0) return;
      l.vx += (dx * 9 + (ex / (far || 1)) * 60) * near; l.vy += (dy * 9 + (ey / (far || 1)) * 60) * near; l.vr += dx * 14 * near; l.still = false;
    }),
    shock: (x, y, power) => all.forEach((l) => {
      if (l.falling) return;
      const near = 1 - Math.hypot(l.hx - x, l.hy - y) / 900;
      if (near <= 0) return;
      l.vy -= 330 * power * near * near; l.vr += Math.sin(l.hx) * 260 * power * near * near; l.still = false;
    }),
    step: (dt, t) => {
      for (const l of all) {
        if (l.still || (l.falling && t < l.wait)) continue;
        if (l.falling) l.el.style.opacity = "1";
        for (let left = dt; left > 0; left -= 1 / 120) {
          const h = Math.min(left, 1 / 120);
          if (l.falling) {
            l.vy += G * h; l.y += l.vy * h; l.x -= l.x * 5 * h; l.r -= l.r * 5 * h;
            if (l.y >= 0) { l.y = 0; if (l.vy > 900) landed(l.line); l.vy *= -0.34; l.vr = 0; if (l.vy > -170) l.falling = false; }
          } else {
            l.vx += (-l.x * 210 - l.vx * 13) * h; l.vy += (-l.y * 210 - l.vy * 13) * h; l.vr += (-l.r * 190 - l.vr * 11) * h;
            l.x += l.vx * h; l.y += l.vy * h; l.r += l.vr * h;
          }
        }
        if (!l.falling && Math.abs(l.x) + Math.abs(l.y) + Math.abs(l.r) < 0.12 && Math.abs(l.vx) + Math.abs(l.vy) + Math.abs(l.vr) < 3) { l.still = true; l.x = l.y = l.r = 0; }
        paint(l);
      }
    },
  };
}

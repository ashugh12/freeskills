"use client";
import "@/app/styles/skill.css";
import { useSay } from "@/lib/say";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Qube } from "@/components/Qube";
import { openRead } from "@/components/Reader";
import type { Card } from "@/content/frontend/types";

type Tone = { tone: string };
type Api = { shake(): void; float(on: boolean): void; stop(): void; grab(el: HTMLElement, x: number, y: number): void; drag(x: number, y: number): void; drop(): void; tilt(): void };
type Motion = typeof DeviceMotionEvent & { requestPermission?: () => Promise<string> };

/** Real buttons with weight. They fall, pile up, float, and feel a shaken window or a tilted phone. */
export function Playground({ cards, children }: { cards: (Card & Tone)[]; children: ReactNode }) {
  const say = useSay();
  const pit = useRef<HTMLDivElement>(null), api = useRef<Api | null>(null), press = useRef({ x: 0, y: 0, moved: false });
  const [live, setLive] = useState(false), [floating, setFloating] = useState(false), [ask, setAsk] = useState(false), [happy, setHappy] = useState(false);
  const list = cards.map((c) => c.slug);

  useEffect(() => {
    const root = pit.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let gone = false;
    const begin = async () => {
      // The cards lie below the lesson now, so the physics loads when they come near.
      await new Promise<void>((ok) => { const eye = new IntersectionObserver((l) => { if (l.some((e) => e.isIntersecting)) { eye.disconnect(); ok(); } }, { rootMargin: "300px" }); eye.observe(root); });
      if (gone) return;
      const M = (await import("matter-js")).default;
      if (gone) return;
      const { Engine, Bodies, Body, Composite, Constraint, Sleeping } = M;
      const engine = Engine.create({ enableSleeping: true });
      const box = root.querySelector<HTMLElement>(".pit-cards")!;
      const items = [...root.querySelectorAll<HTMLElement>("[data-body]")].filter((el) => el.offsetWidth);
      const sizes = items.map((el) => [el.offsetWidth, el.offsetHeight]);
      let W = 0, H = 0, walls: Matter.Body[] = [], homes: [number, number][] = [], drifting = false, hand: Matter.Constraint | null = null, raf = 0, before = 0, seen = true;
      const area = () => {
        Composite.remove(engine.world, walls);
        const r = box.getBoundingClientRect(), t = root.querySelector(".pit-words")!.getBoundingClientRect(), wall = { isStatic: true, friction: 0.6 };
        W = r.width; H = r.height;
        walls = [Bodies.rectangle(W / 2, H + 40, W * 3, 80, wall), Bodies.rectangle(-40, H / 2 - 600, 80, H + 2400, wall), Bodies.rectangle(W + 40, H / 2 - 600, 80, H + 2400, wall), Bodies.rectangle(W / 2, -900, W * 3, 80, wall)];
        // The words are solid, so nothing ever covers them.
        const beside = t.width < W * 0.75;
        if (beside) walls.push(Bodies.rectangle(t.left - r.left + t.width / 2 - 30, t.top - r.top + t.height / 2, t.width + 60, t.height + 20, wall), Bodies.rectangle(t.left - r.left + t.width / 2 - 40, (t.top - r.top) / 2 - 400, t.width + 80, t.top - r.top + 800, wall));
        Composite.add(engine.world, walls);
        const left = beside ? t.right - r.left + 30 : 0, top = 14, wide = W - left, cols = Math.max(2, Math.floor(wide / (sizes[1][0] + 18))), rows = Math.ceil(items.length / cols);
        homes = items.map((_, i) => [left + (wide / cols) * ((i % cols) + 0.5), top + ((H - top - 20) / rows) * (Math.floor(i / cols) + 0.5)]);
      };
      area();
      const bodies = items.map((el, i) => {
        const [w, h] = sizes[i], words = root.querySelector(".pit-words")!.getBoundingClientRect(), r = box.getBoundingClientRect(), from = words.width < r.width * 0.75 ? words.right - r.left + w * 0.7 : w * 0.6;
        return Bodies.rectangle(from + Math.random() * Math.max(1, W - from - w * 0.6), -80 - i * 62, w, h, { chamfer: { radius: Math.min(16, h / 5) }, restitution: 0.28, friction: 0.35, frictionAir: 0.012, density: 0.0014, angle: (Math.random() - 0.5) * 0.7, sleepThreshold: 45 });
      });
      Composite.add(engine.world, bodies);
      root.dataset.live = "true"; setLive(true);
      const paint = () => bodies.forEach((b, i) => { items[i].style.transform = `translate(${(b.position.x - sizes[i][0] / 2).toFixed(1)}px, ${(b.position.y - sizes[i][1] / 2).toFixed(1)}px) rotate(${b.angle.toFixed(3)}rad)`; });
      const frame = (ms: number) => {
        raf = 0;
        const dt = Math.min(24, ms - (before || ms - 16)); before = ms;
        if (drifting) bodies.forEach((b, i) => {
          const [hx, hy] = homes[i], s = ms / 1000;
          Body.applyForce(b, b.position, { x: (hx + Math.sin(s / (1.3 + (i % 5) * 0.23) + i) * 12 - b.position.x) * 1.6e-6 * b.mass, y: (hy + Math.cos(s / (1.6 + (i % 4) * 0.27) + i * 2) * 12 - b.position.y) * 1.6e-6 * b.mass });
          Body.setAngularVelocity(b, b.angularVelocity * 0.97 + (Math.sin(s / 2 + i) * 0.07 - b.angle) * 0.0012);
        });
        // Cards like to lie the right way up, so people can read them.
        else bodies.forEach((b) => { if (b.isSleeping || b === hand?.bodyB) return; const lean = Math.atan2(Math.sin(b.angle), Math.cos(b.angle)); if (Math.abs(lean) > 0.3) Body.setAngularVelocity(b, b.angularVelocity * 0.95 - lean * 0.014); });
        Engine.update(engine, dt);
        bodies.forEach((b, i) => { if (b.position.y > H + 200 || b.position.x < -200 || b.position.x > W + 200) { Body.setPosition(b, { x: homes[i][0], y: -60 }); Body.setVelocity(b, { x: 0, y: 0 }); } });
        paint();
        if (seen && (drifting || hand || bodies.some((b) => !b.isSleeping))) raf = requestAnimationFrame(frame);
      };
      const wake = () => { bodies.forEach((b) => Sleeping.set(b, false)); if (!raf && seen) { before = 0; raf = requestAnimationFrame(frame); } };
      const kick = (x: number, y: number, wild = 0) => { wake(); bodies.forEach((b) => { Body.setVelocity(b, { x: b.velocity.x + x + (Math.random() - 0.5) * wild, y: b.velocity.y + y - Math.random() * wild }); Body.setAngularVelocity(b, b.angularVelocity + (Math.random() - 0.5) * 0.02 * (Math.abs(x) + Math.abs(y) + wild) * 0.2); }); };
      const off: (() => void)[] = [];
      const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }); eye.observe(root); off.push(() => eye.disconnect());
      let wide = box.clientWidth, later: ReturnType<typeof setTimeout>;
      // A phone's address bar changes the height all the time. Only a new width drops the cards again.
      const fit = () => { clearTimeout(later); later = setTimeout(() => {
        if (!box.clientWidth || Math.abs(box.clientWidth - wide) < 3) return;
        wide = box.clientWidth; area();
        bodies.forEach((b, i) => { Body.setPosition(b, { x: homes[i][0], y: -60 - i * 62 }); Body.setVelocity(b, { x: 0, y: 0 }); Body.setAngle(b, (Math.random() - 0.5) * 0.5); });
        wake();
      }, 180); };
      addEventListener("resize", fit); off.push(() => { clearTimeout(later); removeEventListener("resize", fit); });
      // Shaking the browser window: its place on the screen changes, and the cards stay behind.
      let sx = screenX, sy = screenY;
      const feel = setInterval(() => { const dx = screenX - sx, dy = screenY - sy; sx = screenX; sy = screenY; if (seen && Math.abs(dx) + Math.abs(dy) > 8 && Math.abs(dx) + Math.abs(dy) < 900) kick(-dx * 0.09, -dy * 0.11); }, 60);
      off.push(() => clearInterval(feel));
      const ios = "DeviceMotionEvent" in window && !!(DeviceMotionEvent as Motion).requestPermission;
      let lx = 0, ly = 1;
      const moved = (e: DeviceMotionEvent) => {
        const a = e.accelerationIncludingGravity; if (!a || a.x === null || a.y === null || drifting) return;
        const sign = ios ? -1 : 1, turn = ((screen.orientation?.angle ?? 0) * Math.PI) / 180, px = (-a.x / 9.8) * sign, py = (a.y / 9.8) * sign;
        const gx = Math.max(-1.6, Math.min(1.6, px * Math.cos(turn) + py * Math.sin(turn))), gy = Math.max(-1.6, Math.min(1.6, py * Math.cos(turn) - px * Math.sin(turn)));
        const jump = Math.hypot(gx - lx, gy - ly);
        if (jump < 0.07) return;
        lx = gx; ly = gy; engine.gravity.x = gx; engine.gravity.y = Math.abs(gy) < 0.2 && Math.abs(gx) < 0.2 ? 0.2 : gy; wake();
        if (jump > 1.1) kick(gx * 6, gy * 6, 5);
      };
      const tilt = () => { addEventListener("devicemotion", moved); off.push(() => removeEventListener("devicemotion", moved)); };
      if (matchMedia("(pointer: coarse)").matches && "DeviceMotionEvent" in window) { if (ios) setAsk(true); else tilt(); }
      api.current = {
        shake: () => kick(0, -11, 15), tilt,
        float: (on) => { drifting = on; engine.gravity.x = 0; engine.gravity.y = on ? 0 : 1; bodies.forEach((b) => { b.frictionAir = on ? 0.035 : 0.012; }); wake(); if (on) kick(0, -3, 3); },
        grab: (el, x, y) => { const i = items.indexOf(el), r = box.getBoundingClientRect(); if (i < 0) return; wake(); const b = bodies[i], p = { x: x - r.left, y: y - r.top }; hand = Constraint.create({ pointA: p, bodyB: b, pointB: { x: p.x - b.position.x, y: p.y - b.position.y }, length: 0, stiffness: 0.14, damping: 0.08 }); Composite.add(engine.world, hand); },
        drag: (x, y) => { if (!hand) return; const r = box.getBoundingClientRect(); hand.pointA = { x: x - r.left, y: y - r.top }; wake(); },
        drop: () => { if (hand) Composite.remove(engine.world, hand); hand = null; },
        stop: () => { cancelAnimationFrame(raf); off.forEach((f) => f()); Engine.clear(engine); },
      };
      wake();
    };
    const t = "requestIdleCallback" in window ? requestIdleCallback(() => begin().catch(() => {}), { timeout: 1200 }) : (setTimeout(() => begin().catch(() => {}), 300) as unknown as number);
    return () => { gone = true; if ("cancelIdleCallback" in window) cancelIdleCallback(t); else clearTimeout(t); api.current?.stop(); api.current = null; };
  }, []);

  const hold = {
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => { press.current = { x: e.clientX, y: e.clientY, moved: false }; if (e.pointerType !== "mouse" || !api.current) return; e.currentTarget.setPointerCapture(e.pointerId); api.current.grab(e.currentTarget, e.clientX, e.clientY); },
    onPointerMove: (e: React.PointerEvent) => { if (!e.buttons) return; if (Math.hypot(e.clientX - press.current.x, e.clientY - press.current.y) > 6) press.current.moved = true; api.current?.drag(e.clientX, e.clientY); },
    onPointerUp: () => api.current?.drop(), onPointerCancel: () => api.current?.drop(),
  };
  /** A tap anywhere between the cards shakes them. An iPhone asks once before it lets the cards feel the phone. */
  const touch = (e: React.MouseEvent) => {
    if ((e.target as Element).closest("[data-body]")) return;
    api.current?.shake();
    if (ask) { setAsk(false); (DeviceMotionEvent as Motion).requestPermission!().then((x) => { if (x === "granted") api.current?.tilt(); }, () => {}); }
  };
  const hop = () => { if (press.current.moved) { press.current.moved = false; return; } setHappy(true); setTimeout(() => setHappy(false), 1400); api.current?.shake(); };
  return (
    <div className="pit" ref={pit}>
      <div className="pit-words">{children}</div>
      <div className="pit-cards" role="group" aria-label={say("Design kit")} onClick={touch}>
        <button type="button" className="pit-qube" data-body {...hold} onClick={hop} aria-label={say("Shake the cards")}><Qube mood={happy ? "happy" : "calm"} size={78} /></button>
        {cards.map((c) => (
          <button key={c.slug} type="button" className="pit-card" data-body data-tone={c.tone} {...hold} onClick={() => { if (press.current.moved) { press.current.moved = false; return; } openRead(c.slug, list); }}><strong>{c.title}</strong><span>{c.hook}</span></button>
        ))}
      </div>
      {live && <button type="button" className="pit-float" onClick={() => { api.current?.float(!floating); setFloating(!floating); }} aria-pressed={floating} aria-label={floating ? say("Drop them") : say("Let them float")} title={floating ? say("Drop them") : say("Let them float")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={floating ? "M12 4v15M6 13l6 6 6-6" : "M4 9c3-4 5-4 8 0s5 4 8 0M4 16c3-4 5-4 8 0s5 4 8 0"} /></svg></button>}
    </div>
  );
}

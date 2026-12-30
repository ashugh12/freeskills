import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { digits, NUMBERS } from "@/lib/dial-number";
import { createMascot, INK, LIGHT, VIOLET, WHITE } from "@/lib/mascot3d";
import type { PhoneSound } from "@/lib/phone-sound";

/*
 * An old telephone in 3D. Our cube lives next to it. Press a number, and the cube jumps on that hole,
 * rides the dial to the stop and lets go. Then the bell rings, and the answers fly out to the right.
 */
const DEEP = 0x5b4ea8, RAD = Math.PI / 180, R = 0.79, STOP = 66;
const angle = (i: number) => (52 + i * 29) * RAD;
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a: number, b: number, t: number) => a + (b - a) * t;
const soft = (t: number) => t * t * (3 - 2 * t), back = (t: number) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
class Stopped extends Error {}

export function createPhone(canvas: HTMLCanvasElement, hear: (s: PhoneSound, long?: number, n?: number) => void, onHole: (n: number) => void) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(renderer), env = pmrem.fromScene(new RoomEnvironment(), 0.04), camera = new THREE.PerspectiveCamera(24, 1, 0.1, 80);
  scene.environment = env.texture; scene.environmentIntensity = 0.62;
  const sun = new THREE.DirectionalLight(0xffffff, 2.3); sun.position.set(-1.6, 10, 5.5); sun.castShadow = true; sun.shadow.mapSize.setScalar(1024); Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 6, bottom: -3, near: 1, far: 22 }); sun.shadow.radius = 6; sun.shadow.normalBias = 0.03; scene.add(sun);
  const lamp = new THREE.DirectionalLight(0xffffff, 0.9); lamp.position.set(6, 3, 6); scene.add(lamp);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.17 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  const gloss = (color: number, rough = 0.2) => new THREE.MeshPhysicalMaterial({ color, roughness: rough, clearcoat: 1, clearcoatRoughness: 0.12 });
  const ink = gloss(INK, 0.24), pale = gloss(LIGHT, 0.34), violet = gloss(VIOLET, 0.32), deep = new THREE.MeshPhysicalMaterial({ color: DEEP, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.25 }), white = gloss(WHITE, 0.4), steel = new THREE.MeshStandardMaterial({ color: 0xd8d8e2, metalness: 0.9, roughness: 0.22 });
  const solid = (g: THREE.BufferGeometry, m: THREE.Material) => { const x = new THREE.Mesh(g, m); x.castShadow = x.receiveShadow = true; return x; };
  const round = (w: number, h: number, d: number, m: THREE.Material, r: number) => solid(new RoundedBoxGeometry(w, h, d, 6, r), m);

  /* The body: its side view, pulled wide, and a little narrower at the top */
  const phone = new THREE.Group(); scene.add(phone);
  {
    const p: [number, number][] = [[-1.5, 0.3], [-1.5, 0.62], [-0.1, 2.5], [1.0, 2.5], [1.35, 0.3]], s = new THREE.Shape(), r = 0.16; // x is minus depth
    p.forEach((b, i) => { const a = p[(i + 4) % 5], c = p[(i + 1) % 5], to = (q: [number, number]): [number, number] => { const l = Math.hypot(q[0] - b[0], q[1] - b[1]); return [b[0] + ((q[0] - b[0]) * r) / l, b[1] + ((q[1] - b[1]) * r) / l]; }, [x, y] = to(a), [u, v] = to(c); if (i) s.lineTo(x, y); else s.moveTo(x, y); s.quadraticCurveTo(b[0], b[1], u, v); }); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 2.7, bevelSize: 0.2, bevelThickness: 0.24, bevelSegments: 8, curveSegments: 10 }); g.translate(0, 0, -1.35); g.rotateY(Math.PI / 2);
    const v = g.attributes.position; for (let i = 0; i < v.count; i++) v.setX(i, v.getX(i) * (1.09 - 0.13 * v.getY(i))); phone.add(solid(toCreasedNormals(g, 0.7), pale));
    for (const x of [-1.25, 1.25]) for (const z of [-1, 1.2]) { const foot = solid(new THREE.CylinderGeometry(0.2, 0.17, 0.16, 28), ink); foot.position.set(x, 0.08, z); phone.add(foot); }
    for (const x of [-0.72, 0.72]) for (const z of [-0.78, -0.18]) { const horn = round(0.26, 0.5, 0.2, violet, 0.08); horn.position.set(x, 2.86, z); phone.add(horn); }
    const bridge = round(1.7, 0.16, 0.8, violet, 0.07); bridge.position.set(0, 2.71, -0.48); phone.add(bridge);
  }

  /* The dial, on the slope */
  const dial = new THREE.Group(), tilt = Math.atan2(1.4, 1.88); dial.position.set(0, 1.6 + 0.2 * Math.sin(tilt), 0.8 + 0.2 * Math.cos(tilt)); dial.rotation.x = -tilt; phone.add(dial);
  const paint = (size: number, draw: (x: CanvasRenderingContext2D, k: number) => void) => { const c = document.createElement("canvas"); c.width = c.height = size; const x = c.getContext("2d")!, map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; const again = () => { x.clearRect(0, 0, size, size); draw(x, size); map.needsUpdate = true; }; again(); return { map, again }; };
  const face = (m: THREE.Texture, r: number) => new THREE.Mesh(new THREE.CircleGeometry(r, 64), new THREE.MeshBasicMaterial({ map: m, transparent: true, toneMapped: false }));
  const font = (px: number) => `600 ${px}px "Instrument Sans Variable", sans-serif`;
  const plate = solid(new THREE.CylinderGeometry(1.14, 1.18, 0.12, 96), white); plate.rotation.x = Math.PI / 2; plate.position.z = 0.02; dial.add(plate);
  const figures = paint(1024, (x, k) => { x.fillStyle = "#14151a"; x.font = font(k * 0.1); x.textAlign = "center"; x.textBaseline = "middle"; NUMBERS.forEach((n, i) => x.fillText(String(n), k / 2 + (Math.cos(angle(i)) * R * k) / 2.2, k / 2 - (Math.sin(angle(i)) * R * k) / 2.2 + k * 0.004)); });
  const numbers = face(figures.map, 1.1); numbers.position.z = 0.085; dial.add(numbers);
  const wheel = new THREE.Group(); dial.add(wheel);
  {
    const s = new THREE.Shape(); s.absarc(0, 0, 1.03, 0, Math.PI * 2); NUMBERS.forEach((_, i) => { const h = new THREE.Path(); h.absarc(R * Math.cos(angle(i)), R * Math.sin(angle(i)), 0.165, 0, Math.PI * 2, true); s.holes.push(h); });
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelSize: 0.02, bevelThickness: 0.025, bevelSegments: 3, curveSegments: 72 }), disc = solid(toCreasedNormals(g, 0.12), deep); disc.position.z = 0.12; wheel.add(disc);
    const cap = solid(new THREE.CylinderGeometry(0.44, 0.48, 0.09, 72), violet); cap.rotation.x = Math.PI / 2; cap.position.z = 0.22; dial.add(cap);
  }
  let word = "";
  const card = paint(512, (x, k) => { x.fillStyle = "#fff"; x.beginPath(); x.arc(k / 2, k / 2, k / 2 - 2, 0, 7); x.fill(); x.fillStyle = "#14151a"; x.textAlign = "center"; x.textBaseline = "middle"; const rows = word.length > 9 && word.includes(" ") ? [word.slice(0, word.indexOf(" ")), word.slice(word.indexOf(" ") + 1)] : [word]; let px = k * 0.25; x.font = font(px); px *= Math.min(1, (k * 0.84) / Math.max(...rows.map((r) => x.measureText(r).width), 1)); x.font = font(px); rows.forEach((r, i) => x.fillText(r, k / 2, k / 2 + (i - (rows.length - 1) / 2) * px * 1.12)); });
  const label = face(card.map, 0.385); label.position.z = 0.27; dial.add(label);
  const stop = new THREE.Group(), hook = round(0.42, 0.08, 0.05, steel, 0.024); hook.position.set(-0.05, 0, 0.27); stop.add(hook); const post = round(0.08, 0.1, 0.24, steel, 0.024); post.position.set(0.17, 0, 0.17); stop.add(post); stop.position.set(0.93 * Math.cos(-24 * RAD), 0.93 * Math.sin(-24 * RAD), 0); stop.rotation.z = -24 * RAD; dial.add(stop);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.022, 12, 48), new THREE.MeshBasicMaterial({ color: WHITE, transparent: true, opacity: 0, toneMapped: false })); halo.position.z = 0.2; dial.add(halo);
  const targets = NUMBERS.map((n, i) => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.23, 20), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); m.position.set(R * Math.cos(angle(i)), R * Math.sin(angle(i)), 0.21); m.userData.n = n; dial.add(m); return m; });

  /* The handset and its cord */
  const top = new THREE.Group(), REST = new THREE.Vector3(0, 3.16, -0.48); top.position.copy(REST); phone.add(top);
  {
    const curve = new THREE.CatmullRomCurve3([[-1.66, -0.02], [-1.25, 0.2], [-0.6, 0.32], [0, 0.35], [0.6, 0.32], [1.25, 0.2], [1.66, -0.02]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
    const grip = solid(new THREE.TubeGeometry(curve, 72, 0.21, 28), ink); grip.scale.z = 1.25; top.add(grip);
    const bowl = new THREE.LatheGeometry([[0, 0.3], [0.2, 0.29], [0.33, 0.2], [0.4, 0.04], [0.47, -0.12], [0.49, -0.24], [0.46, -0.31], [0.38, -0.33], [0, -0.33]].map(([x, y]) => new THREE.Vector2(x, y)), 56);
    for (const q of [-1, 1]) { const end = solid(bowl, ink); end.castShadow = false; end.position.set(q * 1.6, -0.02, 0); end.rotation.z = q * 0.12; top.add(end); }
  }
  const cord = solid(new THREE.BufferGeometry(), ink); phone.add(cord); let cordAt = "";
  const hang = () => {
    const a = top.localToWorld(new THREE.Vector3(-1.72, -0.3, 0)); phone.worldToLocal(a); const key = a.toArray().map((x) => x.toFixed(2)).join(); if (key === cordAt) return; cordAt = key;
    const path = new THREE.CatmullRomCurve3([a, new THREE.Vector3(a.x - 0.42, a.y - 0.75, a.z + 0.22), new THREE.Vector3(-2.3, 0.95, 0.15), new THREE.Vector3(-2.2, 0.2, 0.35), new THREE.Vector3(-1.75, 0.2, -0.2), new THREE.Vector3(-1.4, 0.45, -0.5)]);
    const n = 300, f = path.computeFrenetFrames(n), pts: THREE.Vector3[] = [], at = new THREE.Vector3();
    for (let i = 0; i <= n; i++) { path.getPointAt(i / n, at); const w = 0.085 * Math.min(1, i / 14, (n - i) / 14), t = i * 0.72; pts.push(at.clone().addScaledVector(f.normals[i], Math.cos(t) * w).addScaledVector(f.binormals[i], Math.sin(t) * w)); }
    cord.geometry.dispose(); cord.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 640, 0.03, 6);
  };

  /* Our cube */
  const SIZE = 0.66, me = createMascot(SIZE), body = new THREE.Group(); body.rotation.order = "ZXY"; body.add(me.group); scene.add(body);
  const HOME = new THREE.Vector3(2.12, SIZE / 2, 1.5), pos = HOME.clone(), look = { x: 0, y: 0 };
  let squash = 0, speed = 0, yaw = -0.3, blink = 1, idle = 2.5, joy = 0, onDial = -1, press = 0;
  const kick = (v: number) => { speed += v; };
  const holeAt = (i: number, z = 0.6) => { const a = angle(i) + wheel.rotation.z; return dial.localToWorld(new THREE.Vector3(R * Math.cos(a), R * Math.sin(a), z)); };

  /* What flies: rings from the bell, and slips of paper */
  const waves = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.016, 10, 90), new THREE.MeshBasicMaterial({ color: VIOLET, transparent: true, opacity: 0, toneMapped: false })); m.visible = false; scene.add(m); return m; });
  const slipSkin = paint(256, (x, k) => { x.fillStyle = "#fff"; x.fillRect(0, 0, k, k); x.fillStyle = "#14151a"; x.fillRect(k * 0.1, k * 0.16, k * 0.5, k * 0.12); x.fillStyle = "#c9c4e4"; x.fillRect(k * 0.1, k * 0.42, k * 0.8, k * 0.07); x.fillRect(k * 0.1, k * 0.56, k * 0.66, k * 0.07); x.fillStyle = "#6558ad"; [0, 1, 2].forEach((i) => x.fillRect(k * (0.1 + i * 0.28), k * 0.78, k * 0.22, k * 0.06)); });
  const slips = Array.from({ length: 8 }, () => { const m = solid(new RoundedBoxGeometry(1.15, 0.8, 0.03, 3, 0.015), new THREE.MeshStandardMaterial({ map: slipSkin.map, roughness: 0.7 })); m.visible = false; scene.add(m); return m; });

  /* Movement: a few small tweens on one clock */
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  type Tween = { from: number; long: number; step: (t: number) => void; done: () => void; fail: (e: Error) => void; run: number };
  const tweens = new Set<Tween>(); let run = 0, raf = 0, last = 0, seen = true, dead = false, hover = -1;
  const go = (mine: number, seconds: number, step: (t: number) => void) => new Promise<void>((done, fail) => { if (mine && mine !== run) return fail(new Stopped()); tweens.add({ from: performance.now(), long: seconds * 1000, step, done, fail, run: mine }); wake(); });
  const hop = (mine: number, to: () => THREE.Vector3, seconds: number, high: number, forward: number) => { const from = pos.clone(); hear("hop"); kick(-3); return go(mine, seconds, (t) => { const k = soft(t); pos.lerpVectors(from, to(), k); pos.y += 4 * t * (1 - t) * high; pos.z += 4 * t * (1 - t) * forward; }); };
  const lift = (mine: number, up: number, seconds: number) => { const y = top.position.y, z = top.rotation.z, x = top.rotation.x; return go(mine, seconds, (t) => { const k = up ? back(t) : soft(t); top.position.y = mix(y, REST.y + up * 0.55, k); top.position.x = mix(top.position.x, 0, k); top.rotation.z = mix(z, up * 0.13, k); top.rotation.x = mix(x, up * -0.25, k); }); };
  const fly = () => slips.forEach((m, i) => { const y = 0.7 - i * 0.24, spin = 1.6 + (i % 3) * 0.7; void go(0, 0.8 + i * 0.075, (t) => { const k = clamp((t * (0.8 + i * 0.075) - i * 0.075) / 0.8); if (k > 0 && !m.visible) hear("paper"); m.visible = k > 0 && k < 1; m.position.set(mix(0.6, 5.2, k ** 1.25), 3.1 + Math.sin(k * Math.PI) * 0.45 + y * k * 2.2, mix(0.9, 2.2, k)); m.rotation.set(-0.3 + Math.sin(k * 5) * 0.4, k * spin, (1 - k) * -0.7); m.scale.setScalar(Math.min(1, k * 5)); }).then(() => { m.visible = false; }, () => {}); });

  async function sequence(list: number[], mine: number) {
    const quick = list.length > 1 ? 0.52 : 1; joy = 0;
    if (Math.abs(wheel.rotation.z) > 0.001) { const w = wheel.rotation.z; await go(mine, 0.12, (t) => { wheel.rotation.z = w * (1 - t); }); }
    let spring: Promise<void> = Promise.resolve();
    for (const n of list) {
      const i = NUMBERS.indexOf(n), far = (STOP + i * 29) * RAD;
      onDial = i; await Promise.all([spring, hop(mine, () => dial.localToWorld(new THREE.Vector3(R * Math.cos(angle(i)), R * Math.sin(angle(i)), 0.72)), 0.36 * quick, 0.5, 0.5)]);
      hear("press"); kick(5); await go(mine, 0.08, (t) => { press = t; pos.copy(holeAt(i, 0.72 - 0.2 * t)); });
      const pull = (0.2 + i * 0.036) * quick; hear("pull", pull); await go(mine, pull, (t) => { wheel.rotation.z = -far * soft(t); pos.copy(holeAt(i, 0.52)); });
      press = 0; kick(3);
      const home = (0.2 + i * 0.05) * quick; hear("back", home, n || 10); spring = go(mine, home, (t) => { wheel.rotation.z = -far * (1 - t); });
    }
    onDial = -1; await Promise.all([spring, hop(mine, () => HOME, 0.42 * quick, 0.7, 0.6).then(() => { hear("land"); kick(4.5); })]);
    joy = 1.8; hear("ring", 0.42);
    waves.forEach((m, k) => { void go(0, 0.75, (t) => { const q = clamp(t * 1.35 - k * 0.17); m.visible = q > 0 && q < 1; m.position.set(0, 3.2, 0.3); m.quaternion.copy(camera.quaternion); m.scale.setScalar(1.3 + q * 1.5); m.material.opacity = 0.75 * (1 - q) ** 1.4; }).catch(() => {}); });
    await go(mine, 0.42, (t) => { const k = (1 - t) * 0.5 + 0.5, s = Math.sin(t * 90); phone.rotation.z = s * 0.012 * k; top.rotation.z = -s * 0.045 * k; top.position.y = REST.y + Math.abs(s) * 0.07 * k; });
    phone.rotation.z = 0; hear("up"); fly(); kick(-4); 
    void lift(mine, 1, 0.24).then(() => go(mine, 0.75, () => {})).then(() => lift(mine, 0, 0.2)).then(() => hear("down")).catch(() => {});
  }

  const frame = (now: number) => {
    raf = 0; if (dead) return; const dt = Math.min(0.05, (now - (last || now)) / 1000), moving = !still.matches; last = now;
    for (const t of [...tweens]) { if (t.run && t.run !== run) { tweens.delete(t); t.fail(new Stopped()); continue; } const k = clamp((performance.now() - t.from) / t.long); t.step(k); if (k === 1) { tweens.delete(t); t.done(); } }
    if (moving) {
      blink -= dt; if (blink < -0.12) blink = 2.4 + Math.random() * 3; idle -= dt; joy -= dt;
      if (idle < 0) { idle = 3 + Math.random() * 4; if (onDial < 0 && !tweens.size) { kick(-3); const y = 0.24 + Math.random() * 0.2; void go(0, 0.42, (t) => { if (onDial < 0) pos.y = HOME.y + 4 * t * (1 - t) * y; }).then(() => kick(2.6)); } }
      for (let t = dt; t > 0; t -= 1 / 120) { const h = Math.min(t, 1 / 120); speed += (-squash * 240 - speed * 11) * h; squash = clamp(squash + speed * h, -0.22, 0.28); }
    }
    const tall = 1 - squash, fat = 1 + squash * 0.55; body.position.copy(pos); if (onDial < 0) body.position.y -= (squash * SIZE) / 2;
    yaw += ((onDial >= 0 ? -0.12 : hover >= 0 ? -0.75 : clamp(look.x * 0.5 - 0.15, -0.6, 0.6)) - yaw) * 0.12; body.rotation.set(onDial >= 0 ? -tilt * 0.75 : 0.12, yaw, onDial >= 0 ? -press * 0.12 : 0); me.group.scale.set(fat, tall, (fat + 1) / 2);
    me.look(hover >= 0 && onDial < 0 ? -1 : look.x, hover >= 0 && onDial < 0 ? 0.8 : look.y); me.blink(moving && blink < 0 ? 1 : 0); me.mood(onDial >= 0 ? "wow" : joy > 0 || hover >= 0 ? "happy" : "calm");
    halo.material.opacity += ((hover >= 0 && onDial < 0 ? 1 : 0) - halo.material.opacity) * 0.3; if (hover >= 0) halo.position.set(R * Math.cos(angle(hover)), R * Math.sin(angle(hover)), 0.2);
    phone.rotation.y += ((moving ? look.x * 0.07 : 0) - phone.rotation.y) * 0.06; hang(); renderer.render(scene, camera); canvas.dataset.ready = "true";
    if (tweens.size || (seen && moving)) raf = requestAnimationFrame(frame);
  };
  function wake() { if (!raf && !dead) { last = 0; raf = requestAnimationFrame(frame); } }

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h;
    const half = Math.tan((camera.fov * RAD) / 2), d = Math.max(2.66 / half, 2.95 / half / camera.aspect); camera.position.set(0, 1.9 + d * 0.33, d * 0.95); camera.lookAt(0.02, 1.9, 0); camera.updateProjectionMatrix(); wake();
  };
  const ray = new THREE.Raycaster(), spot = new THREE.Vector2();
  const find = (e: PointerEvent) => { const b = canvas.getBoundingClientRect(); spot.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); ray.setFromCamera(spot, camera); const hit = ray.intersectObjects(targets)[0]; return hit ? targets.indexOf(hit.object as (typeof targets)[0]) : -1; };
  const over = (e: PointerEvent) => { const b = canvas.getBoundingClientRect(); look.x = clamp((e.clientX - b.left - b.width / 2) / 500, -1, 1); look.y = clamp(-(e.clientY - b.top - b.height * 0.7) / 400, -1, 1); const inside = e.target === canvas && e.pointerType !== "touch"; hover = inside ? find(e) : -1; canvas.style.cursor = hover >= 0 ? "pointer" : ""; wake(); };
  const tap = (e: MouseEvent) => { const i = find(e as PointerEvent); if (i >= 0) onHole(NUMBERS[i]); };
  addEventListener("pointermove", over, { passive: true }); canvas.addEventListener("click", tap);
  const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }); eye.observe(canvas);
  const fit = new ResizeObserver(resize); fit.observe(canvas); resize();
  void document.fonts?.ready.then(() => { if (dead) return; figures.again(); card.again(); wake(); });

  return {
    word(text: string) { if (text === word) return; word = text; card.again(); wake(); },
    /** Ends when the answers may be shown. A hidden tab does not draw, so a clock ends it too. */
    async dial(what: string | number) {
      const mine = ++run; tweens.forEach((t) => { if (t.run) { tweens.delete(t); t.fail(new Stopped()); } }); phone.rotation.z = 0; press = 0; if (still.matches) return;
      top.position.copy(REST); top.rotation.set(0, 0, 0);
      await Promise.race([sequence(digits(what), mine).catch((e) => { if (!(e instanceof Stopped)) throw e; }), new Promise((r) => setTimeout(r, 4500))]);
    },
    dispose() { dead = true; run = -1; cancelAnimationFrame(raf); removeEventListener("pointermove", over); canvas.removeEventListener("click", tap); eye.disconnect(); fit.disconnect(); scene.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); const m = o.material as THREE.MeshBasicMaterial; m.map?.dispose(); m.dispose(); } }); env.dispose(); pmrem.dispose(); renderer.dispose(); },
  };
}

import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/*
 * The front page scene. Everything is a function of one clock, so any moment can be shown again.
 * 0 to INTRO: the logo is built. Then four chapters of CHAPTER seconds. Then the whole logo.
 */
export const INTRO = 2.6;
export const CHAPTER = 6.5;
export const END = INTRO + CHAPTER * 4;

const INK = 0x17171b, YELLOW = 0xffd23f, WHITE = 0xffffff;
const TILE = 2.3; // distance of a tile's centre from the middle
const MOVE = 1.25; // seconds the camera and the cube need to reach the next tile

type V3 = [number, number, number];
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2; };
const spring = (x: number) => { x = clamp(x); return x === 0 || x === 1 ? x : 1 - Math.cos(x * Math.PI * 2.4) * Math.exp(-5.5 * x) * (1 - x); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const arc = (a: V3, b: V3, t: number, h: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t) + Math.sin(Math.PI * clamp(t)) * h, mix(a[2], b[2], t)];

export type Stage = { resize(): void; draw(t: number, idle: number): void; point(x: number, y: number): void; poke(): void; dive(): void; lighten(): void; dispose(): void };

export function createStage(canvas: HTMLCanvasElement, small: boolean): Stage {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.55;
  const sun = new THREE.DirectionalLight(0xffffff, 2.5);
  sun.position.set(-5, 13, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 });
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 120);

  const paint = (color: number, gloss = 0.4) => new THREE.MeshPhysicalMaterial({ color, roughness: 1 - gloss, clearcoat: gloss, clearcoatRoughness: 0.3 });
  const ink = paint(INK, 0.6), yellow = paint(YELLOW, 0.5), white = paint(WHITE, 0.25), grey = paint(0xd9dbe3, 0.25);

  const box = (w: number, h: number, d: number, m: THREE.Material, r = 0.12) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), m);
    mesh.castShadow = mesh.receiveShadow = true;
    return mesh;
  };
  /** A flat slab with the logo's round corners. Its top is at y = 0. */
  const slab = (size: number, radius: number, height: number, m: THREE.Material) => {
    const s = size / 2 - 0.08, r = radius, p = new THREE.Shape();
    p.moveTo(-s + r, -s); p.lineTo(s - r, -s); p.quadraticCurveTo(s, -s, s, -s + r); p.lineTo(s, s - r); p.quadraticCurveTo(s, s, s - r, s);
    p.lineTo(-s + r, s); p.quadraticCurveTo(-s, s, -s, s - r); p.lineTo(-s, -s + r); p.quadraticCurveTo(-s, -s, -s + r, -s);
    const g = new THREE.ExtrudeGeometry(p, { depth: height - 0.16, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 5, curveSegments: 24 });
    g.rotateX(-Math.PI / 2); g.translate(0, -height + 0.08, 0);
    const mesh = new THREE.Mesh(toCreasedNormals(g, 0.6), m);
    mesh.castShadow = mesh.receiveShadow = true;
    return mesh;
  };
  const label = (text: string, w: number, h: number, color: string, size = 0.5) => {
    const c = document.createElement("canvas"), k = 220;
    c.width = w * k; c.height = h * k;
    const x = c.getContext("2d")!;
    let px = size * h * k;
    x.font = `600 ${px}px "Instrument Sans Variable", sans-serif`;
    const wide = x.measureText(text).width;
    if (wide > c.width * 0.88) { px *= (c.width * 0.88) / wide; x.font = `600 ${px}px "Instrument Sans Variable", sans-serif`; }
    x.fillStyle = color; x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText(text, c.width / 2, c.height / 2 + px * 0.04);
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false }));
  };
  /** A block with a name on its front. */
  const sign = (text: string, w: number, h: number, d: number, m: THREE.Material, color: string, size?: number, up = 0) => {
    const g = new THREE.Group(), l = label(text, w, 1, color, size);
    l.position.set(0, up, d / 2 + 0.006);
    g.add(box(w, h, d, m), l);
    return g;
  };

  // The logo
  const world = new THREE.Group();
  scene.add(world);
  const base = slab(10, 2.75, 1.1, ink);
  base.position.y = -0.35;
  world.add(base);
  const centres: V3[] = [[-TILE, 0, -TILE], [TILE, 0, -TILE], [-TILE, 0, TILE], [TILE, 0, TILE]];
  const tiles = centres.map(([x, , z]) => { const t = slab(4.2, 1.25, 0.6, white); t.position.set(x, 0, z); world.add(t); return t; });
  const sets = centres.map(([x, , z]) => { const g = new THREE.Group(); g.position.set(x, 0, z); world.add(g); return g; });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.5; floor.receiveShadow = true;
  scene.add(floor);
  const you = box(0.62, 0.62, 0.62, yellow, 0.15);
  world.add(you);

  // 1. Learn: two skills meet and become a third thing
  const pairs = [["Sales", "Follow-ups, written"], ["Python", "An agent, built"], ["Law", "Contracts, checked"]].map(([a, b]) => {
    const left = sign(a, 1.45, 1.6, 1, grey, "#17171b", 0.36, 0.44), out = sign(b, 3.3, 0.72, 0.6, yellow, "#17171b", 0.34);
    sets[0].add(left, out);
    return { left, out };
  });
  const ai = sign("AI", 1.45, 1.6, 1, ink, "#ffffff", 0.42, 0.44);
  sets[0].add(ai);

  // 2. Build: a sentence becomes a game
  const says = sign("Make the cube jump", 3.5, 0.86, 0.3, ink, "#ffffff", 0.36);
  says.position.set(0, 1.75, -1.35);
  const track = box(3.7, 0.1, 1.1, grey, 0.05);
  track.position.set(0, 0.05, 0.55);
  sets[1].add(says, track);
  const hurdles = Array.from({ length: 3 }, () => { const h = box(0.28, 0.5, 0.9, ink, 0.1); sets[1].add(h); return h; });

  // 3. Share: a big thing made by many people, with one piece missing
  const many = new THREE.Group();
  sets[2].add(many);
  const gap = 0.7;
  const bits: { mesh: THREE.Mesh; to: V3; from: V3; at: number }[] = [];
  for (let i = 0; i < 27; i++) {
    const x = (i % 3) - 1, y = (Math.floor(i / 3) % 3) - 1, z = Math.floor(i / 9) - 1;
    if (x === 1 && y === 1 && z === 1) continue;
    const mesh = box(0.64, 0.64, 0.64, i % 7 === 3 ? ink : i % 2 ? grey : white, 0.12);
    many.add(mesh);
    const a = i * 2.4;
    bits.push({ mesh, to: [x * gap, y * gap, z * gap], from: [Math.cos(a) * 3.2, 2.5 + (i % 5) * 0.7, Math.sin(a) * 3.2], at: 0.7 + (y + 1) * 0.45 + (i % 9) * 0.05 });
  }
  const merged = sign("Merged", 1.9, 0.62, 0.3, ink, "#ffffff", 0.34);
  const summer = sign("Google Summer of Code", 3.7, 0.7, 0.3, ink, "#ffffff", 0.3);
  summer.position.set(0, 3.0, -1.3);
  sets[2].add(merged, summer);

  // 4. Earn: steps, and the last one is your own
  const steps = ["Mercor", "micro1", "Google", "OpenAI", "Yours"].map((name, i) => {
    const h = 0.55 + i * 0.42, g = new THREE.Group(), last = i === 4;
    const b = box(0.76, h, 1.1, last ? ink : i % 2 ? white : grey, 0.1);
    b.position.y = h / 2;
    const l = label(name, 0.72, 0.4, last ? "#ffffff" : "#17171b", 0.62);
    l.position.set(0, h - 0.27, 0.556);
    g.add(b, l); g.position.set(-1.6 + i * 0.8, 0, 0);
    sets[3].add(g);
    return { g, h };
  });

  const local = (c: number, p: V3): V3 => [centres[c][0] + p[0], p[1], centres[c][2] + p[2]];
  const TURN = -0.5; // how far the big cube turns once it is complete
  const JUMPS = 0.9;
  /** Where the cube is inside a chapter, u seconds after it began. */
  const youIn = (c: number, u: number): { p: V3; r: V3 } => {
    if (c === 0) {
      const k = (u - 1.3) / 1.65, n = k - Math.floor(clamp(k, 0, 2)), hop = clamp((n - 0.12) / 0.36);
      const y = 1.91 + (n < 1 ? Math.sin(Math.PI * hop) * 1.2 : 0);
      return { p: local(0, [0, y, -0.1]), r: [0, hop * Math.PI, 0] };
    }
    if (c === 1) {
      const n = u < 1.9 ? 0 : ((u - 1.9) / JUMPS) % 1, up = clamp((n - 0.12) / 0.76);
      return { p: local(1, [-0.7, 0.41 + Math.sin(Math.PI * up) * 1.05, 0.55]), r: [0, 0, -ease(up) * Math.PI] };
    }
    if (c === 2) {
      const f = ease((u - 2.9) / 0.9), turn = ease((u - 4.1) / 1.8) * TURN;
      const s: V3 = [gap * Math.cos(turn) + gap * Math.sin(turn), 1.06 + gap, -gap * Math.sin(turn) + gap * Math.cos(turn)];
      return { p: local(2, arc([1.55, 0.31, 1.5], s, f, 1.3)), r: [f * Math.PI * 2, turn, 0] };
    }
    const k = clamp((u - 1.7) / 0.8, 0, 4), i = Math.min(3, Math.floor(k)), f = ease(clamp((k - i) / 0.72));
    const at = (n: number): V3 => [-1.6 + n * 0.8, steps[n].h + 0.31, 0];
    return { p: local(3, arc(at(i), at(i + 1), f, 0.75)), r: [0, 0, -(i + f) * Math.PI / 2] };
  };

  const show = (o: THREE.Object3D, s: number) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(s, 0.002)); };
  const pose = (t: number, idle: number) => {
    base.scale.setScalar(Math.max(0.002, spring(t / 1.1)));
    tiles.forEach((tile, i) => { const f = clamp((t - 0.45 - i * 0.17) / 0.75); tile.visible = f > 0; tile.position.y = mix(7, 0, 1 - (1 - f) ** 3) + (f === 1 ? 0 : Math.sin(f * 9) * 0.1 * (1 - f)); tile.rotation.z = (1 - f) * 0.7; });
    const u = (c: number) => t - INTRO - c * CHAPTER;

    const a = u(0);
    const live = a >= 1.1 ? Math.min(2, Math.floor((a - 1.3) / 1.65)) : -1;
    pairs.forEach(({ left, out }, i) => {
      const on = i === Math.max(0, live) && a > 0.8, s = i === 0 ? a - 0.8 : a - 1.3 - i * 1.65;
      left.visible = on; out.visible = false;
      if (!on) return;
      const k = clamp((a - 1.3 - i * 1.65) / 1.65);
      left.scale.setScalar(Math.max(0.002, spring(s / 0.45)));
      left.position.set(mix(-1.05, -0.74, ease((k - 0.28) / 0.2)), 0.8, -0.1);
      const o = i < 2 ? (k > 0.94 ? 0 : spring((k - 0.46) / 0.3)) : spring((k - 0.46) / 0.3);
      show(out, o); out.position.set(0, 0.36, 1.12);
    });
    const kk = clamp((a - 1.3 - Math.max(0, live) * 1.65) / 1.65);
    show(ai, spring((a - 0.9) / 0.45)); ai.position.set(mix(1.05, 0.74, ease((kk - 0.28) / 0.2)), 0.8, -0.1);

    const b = u(1), clock = b > CHAPTER ? b + idle : b;
    show(says, t >= END ? 0 : spring((b - 0.8) / 0.5)); show(track, clamp((b - 1.2) / 0.4));
    hurdles.forEach((h, i) => {
      // A block passes under the cube at the top of each jump.
      const phase = (((clock - 1.9) / JUMPS - 0.5 + i) % 3 + 3) % 3, x = -0.7 + (phase > 1.5 ? 3 - phase : -phase) * 1.35;
      const edge = clamp((1.75 - Math.abs(x)) / 0.3);
      show(h, b > 1.6 && b <= CHAPTER ? edge * clamp((b - 1.6) / 0.3) : b > CHAPTER ? edge : 0); h.position.set(x, 0.33, 0.55);
    });

    const s = u(2), turn = ease((s - 4.1) / 1.8) * TURN, done = s > CHAPTER;
    const beat = 1 + Math.sin(Math.PI * clamp((s - 3.75) / 0.35)) * 0.09;
    many.position.y = 1.06; many.rotation.y = turn; many.scale.setScalar(beat);
    bits.forEach(({ mesh, to, from, at }) => { const f = ease((s - at) / 0.75); mesh.visible = f > 0; mesh.position.set(...arc(from, to, f, 0.6)); mesh.rotation.set((1 - f) * 4, (1 - f) * 3, 0); });
    show(merged, spring((s - 4.2) / 0.5)); show(summer, t >= END ? 0 : spring((s - 0.9) / 0.5)); merged.position.set(0, 0.31, 1.68);

    const e = u(3);
    steps.forEach(({ g }, i) => { const f = spring((e - 0.6 - i * 0.12) / 0.6); g.visible = f > 0; g.scale.set(1, Math.max(0.002, f), 1); });

    // One scene at a time. All four come back at the end.
    sets.forEach((g, i) => {
      const gone = i < 3 ? 1 - ease((u(i) - CHAPTER) / 0.7) : 1;
      show(g, t >= END ? (i === 3 ? 1 : spring((idle - 0.5 - i * 0.18) / 0.6)) : gone);
    });

    // The cube falls in, then jumps from one tile to the next.
    const c = clamp(Math.floor((t - INTRO) / CHAPTER), 0, 3);
    let now: { p: V3; r: V3 };
    if (t < INTRO) {
      const f = clamp((t - 1.35) / 0.8), fall = f < 0.55 ? 1 - (f / 0.55) ** 2 : Math.sin(((f - 0.55) / 0.45) * Math.PI) * 0.12;
      now = { p: [0, 0.31 + fall * 7, 0], r: [fall * 2, 0, 0] };
      you.visible = f > 0;
    } else {
      you.visible = true;
      const from = c === 0 ? { p: [0, 0.31, 0] as V3, r: [0, 0, 0] as V3 } : youIn(c - 1, CHAPTER), v = t - INTRO - c * CHAPTER;
      if (v < MOVE) { const to = youIn(c, MOVE), f = ease(v / MOVE); now = { p: arc(from.p, to.p, f, 2.2), r: [f * Math.PI * 2, 0, 0] }; }
      else now = youIn(c, Math.min(v, CHAPTER));
    }
    you.position.set(...now.p); you.rotation.set(...now.r);
    if (t >= END) you.position.y += Math.abs(Math.sin(idle * 2.6)) * 0.5;
    if (done) many.rotation.y = TURN;
  };

  // Camera
  const look = new THREE.Vector3(), eye = new THREE.Vector3();
  let mx = 0, my = 0, px = 0, py = 0, poked = 9, diving = -1, last = 0;
  type Shot = { at: V3; r: number; yaw: number; pitch: number };
  const whole = (idle: number): Shot => ({ at: [0, 0.1, 0], r: 6.35, yaw: -0.42 + Math.sin(idle * 0.35) * 0.16, pitch: 0.86 });
  const shots: Shot[] = [
    { at: [-TILE, 1.05, -TILE], r: 2.85, yaw: -0.3, pitch: 0.55 }, { at: [TILE, 0.95, -TILE], r: 2.8, yaw: 0.3, pitch: 0.42 },
    { at: [-TILE, 1.45, TILE], r: 3.05, yaw: -0.38, pitch: 0.5 }, { at: [TILE, 1.15, TILE], r: 2.8, yaw: 0.24, pitch: 0.3 },
  ];
  const drift = (s: Shot, v: number): Shot => ({ ...s, yaw: s.yaw * (1 - v / 5), r: s.r - v * 0.03 });
  const between = (a: Shot, b: Shot, f: number): Shot => ({
    at: [0, 1, 2].map((i) => mix(a.at[i], b.at[i], f)) as V3, r: mix(a.r, b.r, f) + Math.sin(Math.PI * f) * 1.6, yaw: mix(a.yaw, b.yaw, f), pitch: mix(a.pitch, b.pitch, f) + Math.sin(Math.PI * f) * 0.12,
  });
  const shotAt = (t: number, idle: number): Shot => {
    if (t < INTRO) { const f = ease(t / INTRO); return { ...whole(0), yaw: mix(-1.5, -0.42, f), r: mix(8, 6.35, f) }; }
    const c = Math.floor((t - INTRO) / CHAPTER), v = t - INTRO - c * CHAPTER;
    if (c > 3) return between(drift(shots[3], CHAPTER), whole(idle), ease(idle / 1.6));
    const from = c === 0 ? whole(0) : drift(shots[c - 1], CHAPTER);
    return between(from, drift(shots[c], v), ease(v / MOVE));
  };

  let W = 1, H = 1, side = false;
  const resize = () => {
    const box = canvas.parentElement!.getBoundingClientRect();
    W = Math.max(1, box.width); H = Math.max(1, box.height);
    side = matchMedia("(min-width: 961px)").matches;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    // Beside the words on wide screens, so the picture's centre moves right.
    if (side) camera.setViewOffset(W, H, -W * 0.21, 0, W, H); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  };
  const draw = (t: number, idle: number) => {
    const now = performance.now() / 1000, dt = Math.min(0.05, now - last); last = now;
    pose(t, idle);
    poked += dt;
    if (poked < 0.7) { you.position.y += Math.sin((Math.PI * poked) / 0.7) * 1.5; you.rotation.y += ease(poked / 0.7) * Math.PI * 2; }
    px += (mx - px) * dt * 5; py += (my - py) * dt * 5;
    const s = shotAt(t, idle);
    const room = Math.min(H, side ? W * 0.56 : W) / H;
    let far = s.r / Math.tan((camera.fov * Math.PI) / 360) / room;
    look.set(...s.at);
    if (diving >= 0) { diving += dt; const f = ease(diving / 0.65); look.lerp(you.position, f); far = mix(far, 0.75, f); }
    const yaw = s.yaw + px * 0.22, pitch = clamp(s.pitch - py * 0.14, 0.12, 1.4);
    eye.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(far).add(look);
    camera.position.copy(eye); camera.lookAt(look);
    renderer.render(scene, camera);
  };
  resize();
  return {
    resize, draw,
    point: (x, y) => { mx = x; my = y; },
    poke: () => { if (poked > 0.7) poked = 0; },
    dive: () => { diving = 0; },
    // For slow devices
    lighten: () => { renderer.setPixelRatio(1); renderer.shadowMap.enabled = false; scene.traverse((o) => { if (o instanceof THREE.Mesh) o.material.needsUpdate = true; }); resize(); },
    dispose: () => {
      scene.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); const m = o.material as THREE.MeshBasicMaterial; m.map?.dispose(); m.dispose(); } });
      env.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
}

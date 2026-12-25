import * as THREE from "three";
import type { Sound } from "@/lib/sound";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/*
 * The front page scene. Everything is a function of one clock, so any moment can be shown again.
 * 0 to INTRO: the logo is built. Then four chapters of CHAPTER seconds. Then the whole logo.
 */
export const INTRO = 4.7;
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

/** Where the words are, in pixels of the canvas. The cube uses them as steps. */
export type Places = { lines: [number, number][]; button: [number, number]; size: number; region: { x: number; y: number; w: number; h: number } };
export const HOPS = [0.8, 1.25, 1.7, 2.15]; // when the cube lands beside each line
export const ON_BUTTON = 2.75;
const LEAP = 3.0, ARRIVE = 4.45;

export type Stage = { jump(): void; holding(): boolean; reset(): void; resize(places: Places): void; draw(t: number, idle: number, moved: number): void; point(x: number, y: number): void; dive(): void; lighten(): void; dispose(): void };

export function createStage(canvas: HTMLCanvasElement, small: boolean, touch: boolean, hear: (name: Sound, power?: number, n?: number, x?: number, y?: number) => void): Stage {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.5;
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
  const ink = paint(INK, 0.6), yellow = paint(YELLOW, 0.62), white = paint(WHITE, 0.25), grey = paint(0xd9dbe3, 0.25);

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
  const you = new THREE.Group(), body = box(0.62, 0.62, 0.62, yellow, 0.19), face = new THREE.Group();
  const eyes = [-0.115, 0.115].map((x) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.075, 6, 14), ink); m.position.set(x, 0.05, 0); m.scale.z = 0.45; face.add(m); return m; });
  face.position.z = 0.305;
  you.add(body, face);
  world.add(you);

  // Bits that fly up when the cube lands
  const BITS = 36, dust = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.22), new THREE.MeshStandardMaterial({ roughness: 0.5 }), BITS);
  dust.castShadow = true; dust.frustumCulled = false;
  const specks = Array.from({ length: BITS }, (_, i) => { dust.setColorAt(i, new THREE.Color([YELLOW, INK, 0xd9dbe3][i % 3])); return { p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, size: 0, ground: 0 }; });
  let nextSpeck = 0;
  const burst = (at: THREE.Vector3, power: number, ground: number, scale = 1) => {
    for (let k = 0; k < 9; k++) {
      const s = specks[nextSpeck++ % BITS], a = (k / 9) * Math.PI * 2 + power;
      s.p.copy(at); s.p.y = ground + 0.05; s.v.set(Math.cos(a) * 2.1, 2.6 + (k % 3) * 0.9, Math.sin(a) * 2.1).multiplyScalar(power * scale ** 0.5); s.life = 0.8; s.size = (0.07 + (k % 3) * 0.03) * scale; s.ground = ground;
    }
  };
  world.add(dust);

  // 1. Learn: two skills meet and become a third thing
  const pairs = [["Sales", "Follow-ups, written"], ["Python", "An agent, built"], ["Law", "Contracts, checked"]].map(([a, b]) => {
    const left = sign(a, 1.45, 1.6, 1, grey, "#17171b", 0.36, 0.44), out = sign(b, 3.3, 0.72, 0.6, yellow, "#17171b", 0.34);
    sets[0].add(left, out);
    return { left, out };
  });
  const ai = sign("AI", 1.45, 1.6, 1, ink, "#ffffff", 0.42, 0.44);
  sets[0].add(ai);

  // 2. Build: a sentence becomes a game
  const says = sign(touch ? "Tap to jump" : "Press Space to jump", 3.5, 0.86, 0.3, ink, "#ffffff", 0.36);
  says.position.set(0, 1.75, -1.35);
  const words = new Map<string, THREE.Mesh>();
  let shown = says.children[1] as THREE.Mesh;
  /** Changes the text on the sign. */
  const say = (text: string) => {
    let next = words.get(text);
    if (!next) { next = label(text, 3.5, 1, "#ffffff", 0.36); next.position.copy(shown.position); words.set(text, next); }
    if (next === shown) return;
    says.remove(shown); says.add(next); shown = next;
  };
  const prompt = shown;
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
  // The game. While someone plays, the film waits.
  const game = { on: false, y: 0, vy: 0, clock: 0, quiet: 0, row: 0, passed: 0, bump: 0, want: 9 };
  /** Where the cube is inside a chapter, u seconds after it began. */
  const youIn = (c: number, u: number): { p: V3; r: V3 } => {
    if (c === 0) {
      const k = (u - 1.3) / 1.65, n = k - Math.floor(clamp(k, 0, 2)), hop = clamp((n - 0.12) / 0.36);
      const y = 1.91 + (n < 1 ? Math.sin(Math.PI * hop) * 1.2 : 0);
      return { p: local(0, [0, y, -0.1]), r: [0, hop * Math.PI * 2, 0] };
    }
    if (c === 1) {
      const n = u < 1.9 ? 0 : ((u + game.clock - 1.9) / JUMPS) % 1, up = clamp((n - 0.12) / 0.76);
      if (game.on) return { p: local(1, [-0.7 - game.bump * 0.25, 0.41 + game.y, 0.55]), r: [0, 0, game.y > 0 ? -ease(clamp(0.5 - game.vy / 13)) * Math.PI * 2 : game.bump * 0.5] };
      return { p: local(1, [-0.7, 0.41 + Math.sin(Math.PI * up) * 1.05, 0.55]), r: [0, 0, -ease(up) * Math.PI * 2] };
    }
    if (c === 2) {
      const f = ease((u - 2.9) / 0.9), turn = ease((u - 4.1) / 1.8) * TURN;
      const s: V3 = [gap * Math.cos(turn) + gap * Math.sin(turn), 1.06 + gap, -gap * Math.sin(turn) + gap * Math.cos(turn)];
      return { p: local(2, arc([1.55, 0.31, 1.5], s, f, 1.3)), r: [f * Math.PI * 2, turn, 0] };
    }
    const k = clamp((u - 1.7) / 0.8, 0, 4), i = Math.min(3, Math.floor(k)), f = ease(clamp((k - i) / 0.72));
    const at = (n: number): V3 => [-1.6 + n * 0.8, steps[n].h + 0.31, 0];
    return { p: local(3, arc(at(i), at(i + 1), f, 0.75)), r: [0, 0, -f * Math.PI * 2] };
  };

  const show = (o: THREE.Object3D, s: number) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(s, 0.002)); };
  const pose = (t: number, idle: number) => {
    base.visible = t > 2.5;
    base.scale.setScalar(Math.max(0.002, spring((t - 2.5) / 1.1)));
    tiles.forEach((tile, i) => { const f = clamp((t - 2.95 - i * 0.17) / 0.75); tile.visible = f > 0; tile.position.y = mix(7, 0, 1 - (1 - f) ** 3) + (f === 1 ? 0 : Math.sin(f * 9) * 0.1 * (1 - f)); tile.rotation.z = (1 - f) * 0.7; });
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

    const b = u(1), clock = (b > CHAPTER ? b + idle : b) + game.clock;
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
    you.visible = t > 0.05;
    if (t < INTRO) {
      now = { p: [0, 0.31, 0], r: [0, 0, 0] };
    } else {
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
  let mx = 0, my = 0, px = 0, py = 0, poked = 9, diving = -1, last = 0, before = 0, wasY = 0, wasV = 0, squash = 0, squashV = 0, shake = 0, blink = 0;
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
    if (t < INTRO) { const f = ease((t - 2.4) / (INTRO - 2.4)); return { ...whole(0), yaw: mix(-1.5, -0.42, f), r: mix(8, 6.35, f) }; }
    const c = Math.floor((t - INTRO) / CHAPTER), v = t - INTRO - c * CHAPTER;
    if (c > 3) return between(drift(shots[3], CHAPTER), whole(idle), ease(idle / 1.6));
    const from = c === 0 ? whole(0) : drift(shots[c - 1], CHAPTER);
    return between(from, drift(shots[c], v), ease(v / MOVE));
  };

  let W = 1, H = 1, spots: Places | null = null;
  const resize = (places: Places) => {
    spots = places;
    W = Math.max(1, canvas.clientWidth); H = Math.max(1, canvas.clientHeight);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    // The picture's centre sits in the free part of the screen.
    const g = places.region;
    camera.setViewOffset(W, H, W / 2 - (g.x + g.w / 2), H / 2 - (g.y + g.h / 2), W, H);
    camera.updateProjectionMatrix();
  };
  const ray = new THREE.Vector3(), facing = new THREE.Vector3(), spot = new THREE.Vector3(), matrix = new THREE.Matrix4(), turnQ = new THREE.Quaternion(), sizeV = new THREE.Vector3(), upright = new THREE.Quaternion();
  /** The point under a pixel, at the depth of the logo. */
  const under = (x: number, y: number, target: THREE.Vector3) => {
    ray.set((x / W) * 2 - 1, 1 - (y / H) * 2, 0.5).unproject(camera).sub(camera.position);
    camera.getWorldDirection(facing);
    return target.copy(camera.position).addScaledVector(ray, spot.set(0, 0.31, 0).sub(camera.position).dot(facing) / ray.dot(facing));
  };
  const toPixel = (v: THREE.Vector3): [number, number] => { spot.copy(v).project(camera); return [((spot.x + 1) / 2) * W, ((1 - spot.y) / 2) * H]; };
  const passed = (t: number, at: number) => before < at && t >= at && t - before < 0.5;

  /** The opening. The cube uses the whole screen: down the headline, onto the button, across to the logo. */
  const open = (t: number) => {
    if (!spots) return;
    const { lines, button, size } = spots, times = [0.15, ...HOPS, ON_BUTTON];
    const points: [number, number][] = [[lines[0][0] + size, -size * 2], ...lines.map(([x, y]): [number, number] => [x + size * 0.75, y - size / 2]), [button[0], button[1] - size / 2]];
    camera.getWorldDirection(facing);
    const perPixel = (2 * spot.set(0, 0.31, 0).sub(camera.position).dot(facing) * Math.tan((camera.fov * Math.PI) / 360)) / H;
    const hits: [number, number][] = [];
    let x: number, y: number, big = (size * perPixel) / 0.62, roll = 0;
    if (t < LEAP) {
      const i = Math.min(4, times.findLastIndex((v) => v <= t)), k = Math.max(0, i), f = clamp((t - times[k]) / (times[k + 1] - times[k]));
      const [a, b] = [points[k], points[k + 1]];
      x = mix(a[0], b[0], k ? f : 1); y = k ? mix(a[1], b[1], f) - Math.sin(Math.PI * f) * size * 1.25 : mix(a[1], b[1], f * f);
      roll = k ? ease(f) * (b[0] < a[0] ? 1 : -1) * Math.PI * 2 : 0;
      if (t > ON_BUTTON) { x = button[0]; y = button[1] - size / 2; roll = 0; }
      HOPS.forEach((at, n) => { if (passed(t, at)) hits.push([1, n]); });
      if (passed(t, ON_BUTTON)) hits.push([1.1, 4]);
    } else {
      const f = clamp((t - LEAP) / (ARRIVE - LEAP)), to = toPixel(spot.set(0, 0.31, 0).clone()), g = f * f * (3 - 2 * f);
      const from = [button[0], button[1] - size / 2], peak = Math.max(0, (from[1] + to[1]) / 2 - size * 1.4);
      x = mix(from[0], to[0], f); y = mix(from[1], to[1], f) - Math.sin(Math.PI * f) * peak;
      big = mix(big, 1, g); roll = -g * Math.PI * 4;
      if (passed(t, LEAP + 0.02)) hear("jump");
      if (passed(t, ARRIVE)) hits.push([1.4, 0]);
    }
    under(x, y, you.position); you.scale.multiplyScalar(big); you.quaternion.copy(camera.quaternion); you.rotateZ(roll);
    if (t >= LEAP) you.quaternion.slerp(upright, clamp((t - LEAP) / (ARRIVE - LEAP)));
    if (t >= ARRIVE) you.position.set(0, 0.31, 0);
    body.castShadow = t > ARRIVE - 0.35; // there is no floor under the headline
    hits.forEach(([power, n]) => hit(power, n));
  };
  const hit = (power: number, n: number, sound: Sound = "land") => {
    squashV -= 9 * power; shake = Math.max(shake, 0.05 * power);
    const s = you.scale.x;
    burst(you.position, clamp(power, 0.5, 1.3), you.position.y - 0.31 * s, s);
    const [x, y] = toPixel(you.position.clone());
    hear(sound, power, n, x, y);
  };

  const play = (dt: number, u: number) => {
    game.bump *= Math.exp(-dt * 7);
    if (!game.on) return;
    game.quiet += dt; game.want += dt;
    if (game.want < 0.14 && game.y === 0) { game.vy = 6.5; game.want = 9; hear("jump"); }
    game.clock += dt * 0.82;
    if (game.vy || game.y) { game.vy -= 18.5 * dt; game.y += game.vy * dt; if (game.y <= 0) { game.y = 0; game.vy = 0; } }
    // One block reaches the cube on every whole beat.
    const beat = (u + game.clock - 1.9) / JUMPS - 0.5, n = Math.floor(beat);
    if (n > game.passed) {
      game.passed = n;
      if (game.y > 0.28) { game.row++; hear("pass", 1, game.row); say(game.row === 1 ? "One!" : `${game.row} in a row`); }
      else { game.row = 0; game.bump = 1; hear("hit"); shake = 0.09; say(touch ? "Tap again" : "Try again"); }
    }
    if (game.quiet > 5 && game.y === 0 && (((u + game.clock - 1.9) / JUMPS) % 1 + 1) % 1 < 0.1) { game.on = false; say(""); says.remove(shown); says.add(prompt); shown = prompt; }
  };

  const draw = (t: number, idle: number, dt: number) => {
    const time = (last += dt), u = t - INTRO, c = Math.floor(u / CHAPTER), v = u - c * CHAPTER;
    if (c === 1) play(dt, v); else if (game.on) game.on = false;
    you.scale.setScalar(1);
    pose(t, idle);

    px += (mx - px) * Math.min(1, dt * 5); py += (my - py) * Math.min(1, dt * 5);
    const s = shotAt(t, idle), g = spots!.region;
    let far = s.r / Math.tan((camera.fov * Math.PI) / 360) / (Math.min(g.w, g.h) / H);
    look.set(...s.at);
    if (diving >= 0) { diving += dt; const f = ease(diving / 0.65); look.lerp(you.position, f); far = mix(far, 0.75, f); }
    const calm = t < INTRO ? clamp((t - 3) / 1.5) : 1;
    const yaw = s.yaw + px * 0.22 * calm, pitch = clamp(s.pitch - py * 0.14 * calm, 0.12, 1.4);
    eye.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(far).add(look);
    shake *= Math.exp(-dt * 9);
    camera.position.copy(eye); camera.lookAt(look);
    camera.position.y += Math.sin(time * 70) * shake * 0.6; camera.updateMatrixWorld();

    if (t < INTRO) open(t); else body.castShadow = true;
    poked += dt;
    if (poked < 0.62) { you.position.y += Math.sin((Math.PI * poked) / 0.62) * 1.35 * you.scale.x; you.rotateY(ease(poked / 0.62) * Math.PI * 2); }
    // Every landing after the opening is felt: squash, bits, sound, letters.
    const y = you.position.y, speed = dt ? (y - wasY) / dt : 0;
    if (t >= INTRO + 0.1 && dt && wasV < -2.2 && speed > wasV * 0.35) {
      const n = c === 3 ? clamp(Math.round((v - 1.7) / 0.8), 0, 4) : 0;
      hit(clamp(-wasV / 8, 0.35, 1), n, c === 3 && v < 5.6 && poked > 0.8 ? "step" : "land");
    }
    wasY = y; wasV = speed;
    [0, 1, 2].forEach((i) => { if (passed(t, INTRO + 1.3 + i * 1.65 + 0.46 * 1.65)) hear("join", 1, i); });
    if (passed(t, INTRO + CHAPTER * 2 + 3.8)) { hear("merge"); shake = 0.08; }

    squashV += (-squash * 420 - squashV * 17) * Math.min(dt, 0.03); squash = clamp(squash + squashV * Math.min(dt, 0.03), -0.38, 0.3);
    const stretch = clamp(Math.abs(speed) * 0.012, 0, 0.16) + squash;
    body.scale.set(1 - stretch * 0.5, 1 + stretch, 1 - stretch * 0.5); body.position.y = 0.31 * Math.min(0, stretch);
    face.position.y = body.position.y; blink = (blink + dt) % 3.4;
    face.position.x = px * 0.05; eyes.forEach((e) => { e.scale.y = blink > 3.25 ? 0.12 : 1; });

    specks.forEach((k, i) => {
      if (k.life > 0) { k.life -= dt; k.v.y -= 13 * dt; k.p.addScaledVector(k.v, dt); if (k.p.y < k.ground + k.size / 2) { k.p.y = k.ground + k.size / 2; k.v.set(k.v.x * 0.6, -k.v.y * 0.3, k.v.z * 0.6); } }
      const z = Math.max(0, k.size * clamp(k.life / 0.3));
      dust.setMatrixAt(i, matrix.compose(k.p, turnQ.setFromAxisAngle(facing.set(0.6, 0.8, 0), k.life * 9), sizeV.setScalar(z || 0.0001)));
    });
    dust.instanceMatrix.needsUpdate = true;
    before = t;
    renderer.render(scene, camera);
  };
  const jump = () => {
    const u = before - INTRO - CHAPTER;
    if (u > 1.6 && u < CHAPTER - 0.05) {
      if (!game.on) Object.assign(game, { on: true, y: Math.max(0, you.position.y - 0.41), vy: 0, row: 0, passed: Math.floor((u + game.clock - 1.9) / JUMPS - 0.5) });
      game.quiet = 0; game.want = 0;
    } else if (poked > 0.62 && before >= INTRO) { poked = 0; hear("jump"); }
  };
  return {
    resize, draw, jump,
    holding: () => game.on,
    reset: () => { Object.assign(game, { on: false, y: 0, vy: 0, clock: 0 }); before = 0; diving = -1; },
    point: (x, y) => { mx = x; my = y; },
    dive: () => { diving = 0; },
    // For slow devices
    lighten: () => { renderer.setPixelRatio(1); renderer.shadowMap.enabled = false; scene.traverse((o) => { if (o instanceof THREE.Mesh) o.material.needsUpdate = true; }); if (spots) resize(spots); },
    dispose: () => {
      scene.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); const m = o.material as THREE.MeshBasicMaterial; m.map?.dispose(); m.dispose(); } });
      env.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
}

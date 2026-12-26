import * as THREE from "three";
import { ARRIVE, CHAPTER, END, INTRO, LEAP, ROLLS } from "@/lib/film-times";
import type { Sound } from "@/lib/sound";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { createMascot, INK, LIGHT, VIOLET, WHITE } from "@/lib/mascot3d";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/*
 * The front page scene. Everything is a function of one clock, so any moment can be shown again.
 * 0 to INTRO: the logo is built. Then four chapters of CHAPTER seconds. Then the whole logo.
 */
// Black, white and one violet in a few tints, nothing else
const PALE = 0xefecf9;
const TILE = 2.3; // distance of a tile's centre from the middle
const MOVE = 1.25; // seconds the camera and the cube need to reach the next tile

type V3 = [number, number, number];
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2; };
const spring = (x: number) => { x = clamp(x); return x === 0 || x === 1 ? x : 1 - Math.cos(x * Math.PI * 2.4) * Math.exp(-5.5 * x) * (1 - x); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** The height of a thrown object: fast at the ends, slow at the top. */
const toss = (x: number) => { x = clamp(x); return 4 * x * (1 - x); };
const arc = (a: V3, b: V3, t: number, h: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t) + toss(t) * h, mix(a[2], b[2], t)];
/** A jump with one small bounce at the end. */
const land = (a: V3, b: V3, t: number, h: number): V3 => (t < 0.8 ? arc(a, b, t / 0.8, h) : [b[0], b[1] + toss((t - 0.8) / 0.2) * h * 0.07, b[2]]);
/** Slow motion in the middle. */
const slowly = (x: number) => { x = clamp(x); return x + 0.135 * Math.sin(2 * Math.PI * x); };

/** Where the words are, in pixels of the canvas. The cube uses them as steps. */
export type Places = { rolls: { from: number; to: number; floor: number }[]; button: [number, number]; size: number; region: { x: number; y: number; w: number; h: number } };
export type Stage = { jump(): void; holding(): boolean; reset(): void; resize(places: Places): void; draw(t: number, idle: number, moved: number): void; point(x: number, y: number): void; dive(): void; lighten(): void; dispose(): void };

export function createStage(canvas: HTMLCanvasElement, small: boolean, touch: boolean, hear: (name: Sound, power?: number, n?: number, x?: number, y?: number) => void, trace: (row: number, x: number, right: boolean) => void): Stage {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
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
  const ink = paint(INK, 0.6), violet = paint(VIOLET, 0.62), white = paint(WHITE, 0.25), light = paint(LIGHT, 0.4);

  const box = (w: number, h: number, d: number, m: THREE.Material, r = 0.035) => {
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

  const matrix = new THREE.Matrix4(), turnQ = new THREE.Quaternion(), sizeV = new THREE.Vector3(), upright = new THREE.Quaternion();

  // The logo
  const world = new THREE.Group();
  scene.add(world);
  const base = slab(10, 2.75, 1.1, ink);
  base.position.y = -0.35;
  world.add(base);
  const centres: V3[] = [[-TILE, 0, -TILE], [TILE, 0, -TILE], [-TILE, 0, TILE], [TILE, 0, TILE]];
  const tiles = centres.map(([x, , z]) => { const t = slab(4.2, 1.25, 0.6, paint(WHITE, 0.2)); t.position.set(x, 0, z); world.add(t); return t; });
  const sets = centres.map(([x, , z]) => { const g = new THREE.Group(); g.position.set(x, 0, z); world.add(g); return g; });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.5; floor.receiveShadow = true;
  scene.add(floor);
  const you = new THREE.Group(), cube = createMascot(0.62), body = cube.group, skin = body.children[0];
  you.add(body);
  world.add(you);

  // Bits that fly up when the cube lands
  const BITS = 60, dust = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.5 }), BITS);
  dust.castShadow = true; dust.frustumCulled = false;
  const specks = Array.from({ length: BITS }, (_, i) => { dust.setColorAt(i, new THREE.Color([VIOLET, INK, WHITE][i % 3])); return { p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, size: 0, ground: 0 }; });
  let nextSpeck = 0;
  const burst = (at: THREE.Vector3, power: number, ground: number, scale = 1) => {
    for (let k = 0; k < 9; k++) {
      const s = specks[nextSpeck++ % BITS], a = (k / 9) * Math.PI * 2 + power;
      s.p.copy(at); s.p.y = ground + 0.05; s.v.set(Math.cos(a) * 2.1, 2.6 + (k % 3) * 0.9, Math.sin(a) * 2.1).multiplyScalar(power * scale ** 0.5); s.life = 0.8; s.size = (0.07 + (k % 3) * 0.03) * scale; s.ground = ground;
    }
  };
  world.add(dust);
  const party = (at: THREE.Vector3) => { for (let k = 0; k < 6; k++) burst(spare.copy(at).add(spare2.set((k % 3) - 1, 0, 0)), 1.1 + (k % 3) * 0.35, at.y, 0.75); };
  const spare = new THREE.Vector3(), spare2 = new THREE.Vector3();

  // People, like figures in an architect's model
  type Person = { c: number; x: number; z: number; tall: number; hat: number; late: number; y: number; v: number; wait: number };
  const folk: Person[] = [];
  centres.forEach((_, c) => {
    const put = (x: number, z: number) => {
      const i = folk.length, dx = Math.max(0, Math.abs(x) - 0.85), dz = Math.max(0, Math.abs(z) - 0.85);
      if (Math.hypot(dx, dz) > 1.1) return;
      folk.push({ c, x: x + Math.sin(i * 9.1) * 0.05, z: z + Math.cos(i * 5.3) * 0.05, tall: 0.88 + ((i * 37) % 10) / 34, hat: (i * 7 + c) % 10 < (c === 0 ? 6 : 1) ? 1 : 0, late: ((i * 13) % 29) / 29, y: 0, v: 0, wait: -1 });
    };
    for (let k = 0; k < 13; k++) put(-1.56 + k * 0.26, -1.55);
    for (let k = 0; k < 10; k++) put(-1.2 + k * 0.266, -1.83);
    for (let k = 0; k < 6; k++) { put(-1.88, -1.15 + k * 0.42); put(1.88, -1.15 + k * 0.42); }
  });
  const crowd = (g: THREE.BufferGeometry, colors: (p: Person, i: number) => number) => {
    const m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 0.75 }), folk.length);
    folk.forEach((p, i) => m.setColorAt(i, new THREE.Color(colors(p, i))));
    m.castShadow = !small; m.frustumCulled = false; world.add(m);
    return m;
  };
  const bodyShape = new THREE.CapsuleGeometry(0.085, 0.15, 4, 10).translate(0, 0.16, 0), headShape = new THREE.SphereGeometry(0.076, 14, 12).translate(0, 0.395, 0);
  const tone = (_: Person, i: number) => (i % 9 === 4 ? INK : i % 13 === 6 ? LIGHT : WHITE);
  const people = [
    crowd(bodyShape, tone), crowd(headShape, tone),
    crowd(new THREE.BoxGeometry(0.21, 0.022, 0.21).rotateY(0.5).translate(0, 0.487, 0), () => INK),
  ];
  const awake = (t: number, c: number, late = 0) => spring((t - ARRIVE - 1.75 - c * 0.16 - late * 0.4) / 0.6);
  const cheer = (c: number, at: THREE.Vector3 | null, power: number) => folk.forEach((p) => { if (p.c === c && p.wait < 0 && p.y === 0) p.wait = at ? Math.hypot(centres[c][0] + p.x - at.x, centres[c][2] + p.z - at.z) * 0.07 : p.late * 0.35; if (p.c === c) p.v = p.y === 0 ? (1.1 + p.late) * power : p.v; });
  const live = (dt: number, t: number, time: number) => {
    if (t < ARRIVE + 1.6) return;
    folk.forEach((p, i) => {
      if (p.wait >= 0) { p.wait -= dt; if (p.wait < 0) p.y = 0.001; }
      if (p.wait < 0 && p.y > 0) { p.v -= 9 * dt; p.y += p.v * dt; if (p.y <= 0) { p.y = 0; p.v = 0; } }
      const s = Math.max(0.0001, awake(t, p.c, p.late)) * p.tall, lean = Math.sin(time * 1.7 + i * 1.3) * 0.06;
      matrix.compose(spare.set(centres[p.c][0] + p.x, p.y, centres[p.c][2] + p.z), turnQ.setFromAxisAngle(spare2.set(0, 0, 1), lean), sizeV.setScalar(s));
      people.forEach((m, k) => m.setMatrixAt(i, k === 2 && !p.hat ? nothing : matrix));
    });
    people.forEach((m) => { m.instanceMatrix.needsUpdate = true; });
  };
  const nothing = new THREE.Matrix4().makeScale(0, 0, 0);

  // Cards, piled up. The cube stamps each one down.
  const CARD = 0.075, print = (title: string, small: string, m: THREE.Material, color: string) => {
    const w = 2.7, h = 1.75, g = new THREE.Group(), c = document.createElement("canvas"), k = 240, x = c.getContext("2d")!;
    c.width = w * k; c.height = h * k; x.fillStyle = color; x.textBaseline = "alphabetic";
    const line = (text: string, size: number, y: number, weight: number) => { let px = size; x.font = `${weight} ${px}px "Instrument Sans Variable", sans-serif`; const wide = x.measureText(text).width, room = c.width - 88; if (wide > room) { px *= room / wide; x.font = `${weight} ${px}px "Instrument Sans Variable", sans-serif`; } x.fillText(text, 44, y); };
    x.globalAlpha = 0.72; line(small, 50, 88, 500); x.globalAlpha = 1; line(title, 92, c.height - 52, 600);
    const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false }));
    face.position.y = CARD / 2 + 0.004;
    g.add(box(w, CARD - 0.008, h, m, 0.03), face);
    return g;
  };
  const pile = (c: number, rows: [string, string][]) => rows.map(([title, small], i) => {
    const last = i === rows.length - 1, dark = !last && i % 2 === 1, g = print(title, small, last ? violet : dark ? ink : white, dark ? "#ffffff" : "#14151a");
    sets[c].add(g);
    return { g, turn: [0.09, -0.07, 0.05, -0.1, 0.02][i] };
  });
  // 1. Learn: what you know, plus AI
  const piles: Record<number, ReturnType<typeof pile>> = {
    0: pile(0, [["Lessons, planned", "Teaching + AI"], ["Follow-ups, written", "Sales + AI"], ["Contracts, checked", "Law + AI"], ["Notes, summarised", "Medicine + AI"], ["An agent, built", "Python + AI"]]),
    2: pile(2, [["Find an issue", "Step 1"], ["Write the fix", "Step 2"], ["Tests pass", "Step 3"], ["Get a review", "Step 4"], ["Merged", "Your name is on it"]]),
  };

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
  const track = box(3.7, 0.1, 1.1, white, 0.05);
  track.position.set(0, 0.05, 0.55);
  sets[1].add(says, track);
  const hurdles = Array.from({ length: 4 }, (_, i) => { const h = box(0.2, 0.46, 0.8, light); sets[1].add(h); return h; });
  // The finish line
  const gate = new THREE.Group();
  [-0.62, 0.62].forEach((z) => { const p = box(0.12, 1.7, 0.12, ink, 0.04); p.position.set(0, 0.85, z); gate.add(p); });
  for (let k = 0; k < 14; k++) { const q = box(0.06, 0.18, 0.18, (k + Math.floor(k / 7)) % 2 ? white : ink, 0.01); q.position.set(0, 1.5 + (k < 7 ? 0 : 0.18), -0.54 + (k % 7) * 0.18); gate.add(q); }
  gate.rotation.y = 0.75;
  sets[1].add(gate);

  // 3. Share: a fix goes from your card to the shared project
  const summer = sign("Google Summer of Code", 2.35, 0.5, 0.12, ink, "#ffffff", 0.22);
  summer.position.set(0.5, 1.12, -1.35); summer.rotation.x = -0.4;
  const branch = new THREE.Group();
  const rod = (points: V3[]) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), 40, 0.05, 12), ink); m.castShadow = true; branch.add(m); };
  rod([[-0.22, 0.12, 0], [-0.22, 0.5, 0], [-0.22, 0.95, 0]]); rod([[-0.22, 0.3, 0], [0.02, 0.4, 0], [0.24, 0.52, 0], [0.24, 0.66, 0]]);
  ([[-0.22, 0.12, light], [-0.22, 0.98, light], [0.24, 0.7, violet]] as [number, number, THREE.Material][]).forEach(([x, y, m]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.125, 28, 20), m); b.position.set(x, y, 0); b.castShadow = true; branch.add(b); });
  branch.position.set(-1.25, 0.02, -1.0); branch.scale.setScalar(1.15);
  sets[2].add(summer, branch);

  // 4. Earn: steps, and the last one is your own
  const names = ["Mercor", "micro1", "Google", "OpenAI", "Anthropic", "Yours"], LASTBAR = names.length - 1, WIDE = 0.68, FLOOR = 0.43, BAND = 0.23;
  type Worker = { b: number; job: number; x: number; y: number; z: number; tall: number; at: number };
  const staff: Worker[] = [];
  const plain = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, g: THREE.Group) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; g.add(q); };
  // Open offices. Each company has one more floor than the last, and the tallest is your own.
  const steps = names.map((name, i) => {
    const floors = i + 1, h = floors * FLOOR + BAND, g = new THREE.Group(), last = i === LASTBAR;
    const color = new THREE.Color(0xffffff).lerp(new THREE.Color(LIGHT), (i + 2) / 6), wall = last ? violet : paint(color.getHex(), 0.3), w = WIDE - 0.06, d = 0.62;
    plain(w, h, 0.04, wall, 0, h / 2, -d / 2, g);
    plain(0.03, h, d, wall, w / 2 - 0.015, h / 2, 0, g);
    plain(0.03, h, d, wall, -w / 2 + 0.015, h / 2, 0, g);
    for (let f = 0; f < floors; f++) plain(w, 0.03, d - 0.01, white, 0, f * FLOOR + 0.015, 0, g);
    plain(w + 0.02, BAND, d + 0.03, last ? violet : i % 2 ? paint(LIGHT, 0.3) : ink, 0, h - BAND / 2, 0, g);
    for (let f = 0; f < floors; f++) {
      const job = (i + f * 3) % 4, y = f * FLOOR + 0.03;
      staff.push({ b: i, job, x: 0, y, z: 0.1, tall: 0.76, at: i * 1.7 + f * 2.3 });
      if (job === 0) { plain(0.16, 0.018, 0.26, ink, 0.18, y + 0.145, 0.1, g); plain(0.018, 0.135, 0.018, ink, 0.2, y + 0.07, 0.1, g); plain(0.014, 0.1, 0.14, white, 0.225, y + 0.205, 0.1, g); }
      if (job === 3) plain(0.3, 0.2, 0.015, white, 0.1, y + 0.24, -0.27, g);
    }
    const l = label(name, w, BAND, i === LASTBAR || i % 2 ? "#14151a" : "#ffffff", 0.66);
    l.position.set(0, h - BAND / 2, d / 2 + 0.022);
    g.add(l); g.position.set((i - LASTBAR / 2) * WIDE, 0, -0.1);
    sets[3].add(g);
    return { g, h, dip: 0, dv: 0, joy: 0 };
  });
  // More people on the pavement
  for (let k = 0; k < 7; k++) staff.push({ b: -1, job: k % 3 === 2 ? 2 : 1, x: 0, y: 0, z: 0.72 + (k % 4) * 0.27, tall: 0.92, at: k * 2.1 });
  const team = (g: THREE.BufferGeometry, color: (i: number) => number, count = staff.length) => {
    const m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 0.75 }), count);
    for (let k = 0; k < count; k++) m.setColorAt(k, new THREE.Color(color(k)));
    m.castShadow = !small; m.frustumCulled = false; sets[3].add(m);
    return m;
  };
  const suit = (i: number) => (i % 4 === 1 ? INK : i % 7 === 3 ? LIGHT : WHITE);
  const crew = [team(bodyShape, suit), team(headShape, suit), team(new THREE.BoxGeometry(0.17, 0.13, 0.15), () => VIOLET)];
  const arms = team(new THREE.CapsuleGeometry(0.026, 0.13, 3, 8).translate(0, -0.075, 0), (k) => suit(k >> 1), staff.length * 2);
  const whole3 = new THREE.Matrix4(), part = new THREE.Matrix4(), turnE = new THREE.Euler();
  /** Everyone in the offices is busy: 0 types, 1 walks, 2 carries a box, 3 presents. */
  const work = (time: number, dt: number) => {
    steps.forEach((b) => { b.joy = Math.max(0, b.joy - dt); });
    staff.forEach((p, i) => {
      const home = p.b < 0 ? null : steps[p.b], joy = home ? clamp(home.joy * 2) : 0, c = time + p.at;
      let x = p.x, y = p.y, face = 0, left = 0, right = 0;
      if (p.job === 0) { x = 0; face = Math.PI / 2; left = -1.25 + Math.sin(c * 17) * 0.16; right = -1.25 - Math.sin(c * 17) * 0.16; y += Math.abs(Math.sin(c * 4)) * 0.004; }
      if (p.job === 1 || p.job === 2) {
        const reach = home ? 0.15 : 1.55, pace = (home ? 0.16 : 0.3) * (p.job === 2 ? 0.75 : 1), lap = ((c * pace) / reach) % 4, q = lap < 2 ? lap - 1 : 3 - lap;
        x = q * reach; face = ((lap < 2 ? 1 : -1) * Math.PI) / 2;
        const swing = Math.sin(c * 9);
        y += Math.abs(swing) * 0.014; left = p.job === 2 ? -1.35 : swing * 0.75; right = p.job === 2 ? -1.35 : -swing * 0.75;
      }
      if (p.job === 3) { x = -0.12; face = 0.35 + Math.sin(c * 1.1) * 0.25; right = -0.2; left = -2.3 + Math.sin(c * 5) * 0.35; }
      if (joy > 0) { left = mix(left, -2.9 + Math.sin(c * 20) * 0.2, joy); right = mix(right, -2.9 - Math.sin(c * 20) * 0.2, joy); y += Math.abs(Math.sin(c * 11)) * 0.045 * joy; }
      const grown = home ? 1 : Math.max(0.0001, spring((time3 - 0.9 - i * 0.02) / 0.6));
      whole3.compose(spare.set(x, y, p.z), turnQ.setFromEuler(turnE.set(0, face, 0)), sizeV.setScalar(p.tall * grown));
      if (home) { home.g.updateMatrix(); whole3.premultiply(home.g.matrix); if (!home.g.visible) whole3.copy(nothing); }
      crew[0].setMatrixAt(i, whole3); crew[1].setMatrixAt(i, whole3);
      crew[2].setMatrixAt(i, p.job === 2 && joy < 0.3 ? matrix.multiplyMatrices(whole3, part.makeTranslation(0, 0.22, 0.19)) : nothing);
      [left, right].forEach((a, k) => arms.setMatrixAt(i * 2 + k, matrix.multiplyMatrices(whole3, part.makeRotationX(a).setPosition(k ? -0.108 : 0.108, 0.285, 0))));
    });
    [...crew, arms].forEach((m) => { m.instanceMatrix.needsUpdate = true; });
  };
  let time3 = 0; // seconds since the last chapter began
  const HOP3 = 0.68;

  const local = (c: number, p: V3): V3 => [centres[c][0] + p[0], p[1], centres[c][2] + p[2]];
  const STAMP = 0.98; // seconds for each card
  const JUMPS = 0.9;
  // The game. While someone plays, the film waits.
  const game = { on: false, y: 0, vy: 0, clock: 0, quiet: 0, clean: 0, first: 0, passed: 0, bump: 0, want: 9, over: 0 };
  const GOAL = 10;
  /** Where the cube is inside a chapter, u seconds after it began. */
  const youIn = (c: number, u: number): { p: V3; r: V3 } => {
    if (c === 0 || c === 2) {
      const k = (u - 1.3) / STAMP, n = clamp(Math.floor(k), 0, 4), f = k < 0 ? 0 : clamp((k - n - 0.25) / 0.6);
      const from = 0.31 + CARD * n, to = from + CARD;
      return { p: local(c, [0.98, f <= 0 ? from : f >= 1 ? to : mix(from, to, f) + toss(f) * 1.15, -0.42]), r: [0, 0, f > 0 && f < 1 ? -f * Math.PI * 2 : 0] };
    }
    if (c === 1) {
      const n = u < 1.9 ? 0 : ((u + game.clock - 1.9) / JUMPS) % 1, up = clamp((n - 0.12) / 0.76);
      if (game.on) return { p: local(1, [-0.7 - game.bump * 0.25, 0.41 + game.y, 0.55]), r: [0, 0, game.y > 0 ? -ease(clamp(0.5 - game.vy / 13)) * Math.PI * 2 : game.bump * 0.5] };
      return { p: local(1, [-0.7, 0.41 + toss(up) * 1.05, 0.55]), r: [0, 0, -ease(up) * Math.PI * 2] };
    }
    const k = clamp((u - 1.7) / HOP3, 0, LASTBAR), i = Math.min(LASTBAR - 1, Math.floor(k)), f = clamp((k - i) / 0.8);
    const at = (n: number): V3 => [(n - LASTBAR / 2) * WIDE, steps[n].h + 0.31 - steps[n].dip, -0.1];
    return { p: local(3, arc(at(i), at(i + 1), f, 0.85)), r: [0, 0, -f * Math.PI * 2] };
  };

  const show = (o: THREE.Object3D, s: number) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(s, 0.002)); };
  const calm = new THREE.Color(PALE), pure = new THREE.Color(WHITE);
  const pose = (t: number, idle: number) => {
    // The small cube unfolds into the black base, in slow motion, and then into four tiles.
    const g = clamp((t - ARRIVE - 0.12) / 1.25), wide = mix(0.075, 1, g < 0.5 ? 2 * g * g : 1 - (-2 * g + 2) ** 2 / 2);
    base.visible = t > ARRIVE; base.scale.set(wide, mix(0.35, 1, wide), wide);
    tiles.forEach((tile, i) => {
      const f = clamp((t - ARRIVE - 0.85 - i * 0.14) / 0.85), e = 1 - (1 - f) ** 3, [x, , z] = centres[i];
      tile.visible = f > 0; tile.scale.setScalar(mix(0.12, 1, e));
      tile.position.set(x * e, toss(f) * 1.5 + (1 - e) * 0.3, z * e); tile.rotation.set((1 - e) * Math.PI * (z > 0 ? 1 : -1), 0, (1 - e) * Math.PI * (x > 0 ? -1 : 1) * 0.5);
      (tile.material as THREE.MeshPhysicalMaterial).color.copy(calm).lerp(pure, 1 - clamp((t - ARRIVE - 1.7 - i * 0.16) / 0.7));
          });
    const u = (c: number) => t - INTRO - c * CHAPTER;

    [0, 2].forEach((c) => piles[c].forEach(({ g, turn }, i) => {
      const k = (u(c) - 1.3) / STAMP - i, f = clamp((k - 0.02) / 0.5), e = 1 - (1 - f) ** 2, rest = CARD * (i + 0.5) + 0.005;
      g.visible = f > 0;
      g.position.set(mix(-3.4, -0.1, e), rest + toss(f * 0.5 + 0.5) * 1.5, mix(1.6, 0.35, e));
      g.rotation.set(0, mix(turn - 1.5, turn, e), (1 - e) * 1.1);
    }));

    const b = u(1), clock = (b > CHAPTER ? b + idle : b) + game.clock;
    show(says, t >= END ? 0 : spring((b - 0.8) / 0.5)); show(track, clamp((b - 1.2) / 0.4));
    const B = (clock - 1.9) / JUMPS - 0.5, finish = game.on ? game.first + GOAL + 1 : 1e9;
    hurdles.forEach((h, i) => {
      // Block m is under the cube when B reaches m.
      const m = Math.floor(B) - 1 + ((((i - Math.floor(B) + 1) % 4) + 4) % 4), x = -0.7 + (m - B) * 1.35, edge = clamp((1.75 - Math.abs(x)) / 0.3);
      show(h, b > 1.6 && m < finish ? edge * clamp((b - 1.6) / 0.3) : 0); h.position.set(x, 0.33, 0.55);
    });
    const gx = -0.7 + (finish - B) * 1.35;
    show(gate, clamp((1.8 - Math.abs(gx)) / 0.3)); gate.position.set(gx, 0.08, 0.55);

    const s = u(2);
    show(summer, spring((s - 0.9) / 0.5)); show(branch, spring((s - 0.7) / 0.6) * 1.15); branch.rotation.y = Math.sin(s * 0.9) * 0.35;

    const e = u(3);
    steps.forEach(({ g }, i) => { const f = spring((e - 0.6 - Math.max(0, i * HOP3 - 0.1)) / 0.7); g.visible = f > 0; g.scale.set(1, Math.max(0.002, f), 1); g.position.y = -steps[i].dip; });

    // One scene at a time. All four come back at the end.
    sets.forEach((g, i) => {
      const gone = i < 3 ? 1 - ease((u(i) - CHAPTER) / 0.7) : 1;
      show(g, t >= END ? (i === 3 ? 1 : spring((idle - 0.5 - i * 0.18) / 0.6)) : gone);
    });

    // Before the tiles open there is only the cube, so nothing else is drawn or worked out.
    if (t < ARRIVE) sets.forEach((g) => { g.visible = false; });
    people.forEach((m) => { m.visible = t > ARRIVE + 1.6; });

    // The cube falls in, then jumps from one tile to the next.
    const c = clamp(Math.floor((t - INTRO) / CHAPTER), 0, 3);
    let now: { p: V3; r: V3 };
    you.visible = t > 0.05;
    if (t < INTRO) {
      now = { p: [0, 0.31, 0], r: [0, 0, 0] };
    } else {
      const from = c === 0 ? { p: [0, 0.31, 0] as V3, r: [0, 0, 0] as V3 } : youIn(c - 1, CHAPTER), v = t - INTRO - c * CHAPTER;
      if (v < MOVE) { const to = youIn(c, MOVE); now = { p: land(from.p, to.p, v / MOVE, 2.4), r: [ease(v / MOVE / 0.8) * Math.PI * 2, 0, 0] }; }
      else now = youIn(c, Math.min(v, CHAPTER));
    }
    you.position.set(...now.p); you.rotation.set(...now.r);
    if (t >= END) you.position.y += Math.abs(Math.sin(idle * 2.6)) * 0.5;
  };

  // Camera
  const look = new THREE.Vector3(), eye = new THREE.Vector3();
  let mx = 0, my = 0, px = 0, py = 0, poked = 9, diving = -1, last = 0, before = 0, wasY = 0, wasV = 0, squash = 0, squashV = 0, shake = 0;
  type Shot = { at: V3; r: number; yaw: number; pitch: number };
  const whole = (idle: number): Shot => ({ at: [0, 0.3, 0], r: 6.35, yaw: -0.42 + Math.sin(idle * 0.35) * 0.16, pitch: 0.86 });
  const shots: Shot[] = [
    { at: [-TILE, 0.45, -TILE], r: 2.65, yaw: -0.3, pitch: 0.82 }, { at: [TILE, 0.85, -TILE], r: 2.75, yaw: 0.3, pitch: 0.5 },
    { at: [-TILE, 0.62, TILE], r: 2.8, yaw: -0.32, pitch: 0.68 }, { at: [TILE, 1.45, TILE], r: 2.55, yaw: 0.14, pitch: 0.2 },
  ];
  const drift = (s: Shot, v: number): Shot => ({ ...s, yaw: s.yaw * (1 - v / 5), r: s.r - v * 0.03 });
  const between = (a: Shot, b: Shot, f: number): Shot => ({
    at: [0, 1, 2].map((i) => mix(a.at[i], b.at[i], f)) as V3, r: mix(a.r, b.r, f) + Math.sin(Math.PI * f) * 1.6, yaw: mix(a.yaw, b.yaw, f), pitch: mix(a.pitch, b.pitch, f) + Math.sin(Math.PI * f) * 0.12,
  });
  const shotAt = (t: number, idle: number): Shot => {
    if (t < INTRO) { const f = ease((t - ARRIVE - 0.1) / 1.9); return { ...whole(0), at: [0, mix(0.31, 0.3, f), 0], yaw: mix(-0.9, -0.42, f), pitch: mix(0.6, 0.86, f), r: mix(2.5, 6.35, f) }; }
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
  const ray = new THREE.Vector3(), facing = new THREE.Vector3(), spot = new THREE.Vector3();
  /** The point under a pixel, at the depth of the logo. */
  const under = (x: number, y: number, target: THREE.Vector3) => {
    ray.set((x / W) * 2 - 1, 1 - (y / H) * 2, 0.5).unproject(camera).sub(camera.position);
    camera.getWorldDirection(facing);
    return target.copy(camera.position).addScaledVector(ray, spot.set(0, 0.31, 0).sub(camera.position).dot(facing) / ray.dot(facing));
  };
  const toPixel = (v: THREE.Vector3): [number, number] => { spot.copy(v).project(camera); return [((spot.x + 1) / 2) * W, ((1 - spot.y) / 2) * H]; };
  const passed = (t: number, at: number) => before < at && t >= at && t - before < 0.5;

  /** The opening. The cube uses the whole screen: down the headline, onto the button, across to the logo. */
  let turned = 0;
  const open = (t: number) => {
    if (!spots) return;
    const { rolls, button, size } = spots;
    camera.getWorldDirection(facing);
    const perPixel = (2 * spot.set(0, 0.31, 0).sub(camera.position).dot(facing) * Math.tan((camera.fov * Math.PI) / 360)) / H;
    const hits: [number, number][] = [];
    let x: number, y: number, big = (size * perPixel) / 0.62, roll = 0;
    if (t < LEAP) {
      const k = Math.max(0, ROLLS.findLastIndex(([a]) => a <= t)), [t0, t1] = ROLLS[k], { from, to, floor } = rolls[k], right = to > from;
      if (t <= t1 || k === ROLLS.length - 1) {
        // A real box tips over its edge, a quarter turn at a time.
        const far = Math.abs(to - from), turns = Math.max(1, Math.round(far / size)), step = far / turns, d = clamp((t - t0) / (t1 - t0)) * turns;
        const n = Math.min(turns - 1, Math.floor(d)), q = d - n, a = q ** 1.35 * (Math.PI / 2), arm = size / Math.SQRT2;
const along = (n + 1) * step - arm * Math.cos(Math.PI / 4 + a);
        x = from + (right ? 1 : -1) * along; y = floor - arm * Math.sin(Math.PI / 4 + a); roll = (right ? -1 : 1) * a;
        if (Math.floor(d) !== turned && t > t0 + 0.02) { turned = Math.floor(d); hear("tick", 1, turned); }
        trace(k, x, right);
      } else {
        const next = rolls[k + 1], f = (t - t1) / (ROLLS[k + 1][0] - t1);
        x = mix(to, next.from, f); y = mix(floor, next.floor, f * f) - size / 2; roll = (right ? -1 : 1) * f * (Math.PI / 2);
        trace(k, right ? 1e5 : -1e5, right);
      }
      ROLLS.forEach(([at], n) => { if (n && passed(t, at)) hits.push([0.7, n]); });
    } else {
      const f = slowly((t - LEAP) / (ARRIVE - LEAP)), to = toPixel(spot.set(0, 0.31, 0).clone());
      const from = [button[0], button[1] - size / 2], peak = Math.max(0, (from[1] + to[1]) / 2 - size * 1.4);
      x = mix(from[0], to[0], f); y = mix(from[1], to[1], f) - toss(f) * peak;
      big = mix(big, 1, f * f * (3 - 2 * f)); roll = -f * Math.PI * 3;
      if (passed(t, LEAP + 0.02)) hear("jump");
      if (passed(t, ARRIVE)) hits.push([1.5, 0]);
    }
    under(x, y, you.position); you.scale.multiplyScalar(big); you.quaternion.copy(camera.quaternion); you.rotateZ(roll);
    if (t >= LEAP) you.quaternion.slerp(upright, clamp((t - LEAP) / (ARRIVE - LEAP)));
    if (t >= ARRIVE) you.position.set(0, 0.31 + toss((t - ARRIVE - 0.9) / 0.9) * 0.9, 0);
    if (t >= ARRIVE) you.rotateY(ease((t - ARRIVE - 0.9) / 0.9) * Math.PI * 2);
    [0, 1, 2, 3].forEach((i) => { if (passed(t, ARRIVE + 1.62 + i * 0.14)) { hear("step", 0.6, i); shake = 0.05; } });
    if (passed(t, ARRIVE + 1.8)) hits.push([1, 0]);
    if (passed(t, INTRO - 0.55)) centres.forEach((_, i) => cheer(i, null, 1.2));
    skin.castShadow = t > ARRIVE - 0.35; // there is no floor under the headline
    hits.forEach(([power, n]) => hit(power, n));
  };
  const hit = (power: number, n: number, sound: Sound = "land") => {
    squashV -= 9 * power; shake = Math.max(shake, 0.05 * power);
    const s = you.scale.x;
    if (before >= LEAP) burst(you.position, clamp(power, 0.5, 1.3), you.position.y - 0.31 * s, s);
    centres.forEach(([cx, , cz], c) => { if (Math.abs(you.position.x - cx) < 2.1 && Math.abs(you.position.z - cz) < 2.1) cheer(c, you.position, power); });
    const [x, y] = toPixel(you.position.clone());
    hear(sound, power, n, x, y);
  };

  const back = () => { says.remove(shown); says.add(prompt); shown = prompt; };
  const play = (dt: number, u: number) => {
    game.bump *= Math.exp(-dt * 7);
    if (!game.on) return;
    game.quiet += dt; game.want += dt;
    if (game.want < 0.14 && game.y === 0) { game.vy = 6.5; game.want = 9; hear("jump"); }
    // At the finish the track stops under the arch, then rolls on for half a beat.
    if (!game.over || game.over > 2.85) game.clock += dt * 0.82;
    if (game.vy || game.y) { game.vy -= 18.5 * dt; game.y += game.vy * dt; if (game.y <= 0) { game.y = 0; game.vy = 0; } }
    // One block reaches the cube on every whole beat. After ten there is a finish line.
    const beat = (u + game.clock - 1.9) / JUMPS - 0.5, n = Math.floor(beat);
    if (game.over) {
      game.over += dt;
      if (game.y === 0 && game.over < 2.6) { game.vy = 6.2; hear("jump"); }
      if (game.over > 3.4 && game.y === 0) { game.on = false; game.over = 0; back(); }
      return;
    }
    if (n > game.passed) {
      game.passed = n;
      const done = n - game.first;
      if (done <= GOAL) {
        if (game.y > 0.28) { game.clean++; hear("pass", 1, game.clean); say(`${game.clean} of ${GOAL}`); cheer(1, you.position, 0.7); }
        else { game.bump = 1; hear("hit"); shake = 0.09; say(`Oops! ${game.clean} of ${GOAL}`); }
      } else {
        game.over = 0.01; hear("merge"); party(you.position); cheer(1, null, 1.7); shake = 0.08;
        say(game.clean === GOAL ? "Perfect run!" : game.clean > 5 ? `Well done! ${game.clean} of ${GOAL}` : `Finished! ${game.clean} of ${GOAL}`);
      }
    }
    if (game.quiet > 5 && game.y === 0 && (((beat + 0.5) % 1) + 1) % 1 < 0.1) { game.on = false; back(); }
  };

  const draw = (t: number, idle: number, dt: number) => {
    const time = (last += dt), u = t - INTRO, c = Math.floor(u / CHAPTER), v = u - c * CHAPTER;
    if (c === 1) play(dt, v); else if (game.on) { game.on = false; game.over = 0; back(); }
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

    if (t < INTRO) open(t); else skin.castShadow = true;
    poked += dt;
    if (poked < 0.62) { you.position.y += Math.sin((Math.PI * poked) / 0.62) * 1.35 * you.scale.x; you.rotateY(ease(poked / 0.62) * Math.PI * 2); }
    // Every landing after the opening is felt: squash, bits, sound, letters.
    const y = you.position.y, speed = dt ? (y - wasY) / dt : 0;
    if (t >= INTRO + 0.1 && dt && wasV < -2.2 && speed > wasV * 0.35) {
      const n = c === 3 ? clamp(Math.round((v - 1.7) / HOP3), 0, LASTBAR) : 0;
      if (c === 3 && v > 1.5) { steps[n].dv += 1.6; steps[n].joy = 1.6; }
      if (c === 3 && n === LASTBAR && v > 1.7) { party(you.position); cheer(3, null, 1.6); steps.forEach((b) => { b.joy = 2.2; }); hear("merge"); }
      hit(clamp(-wasV / 8, 0.35, 1), n, c === 3 && v < 5.8 && poked > 0.8 ? "step" : "land");
    }
    wasY = y; wasV = speed;
    [0, 2].forEach((k) => piles[k].forEach((_, i) => { if (passed(t, INTRO + CHAPTER * k + 1.3 + STAMP * (i + 0.85))) { hear("join", 1, i); if (k === 2 && i === 4) { hear("merge"); shake = 0.08; party(you.position); cheer(2, null, 1.7); } } }));
    steps.forEach((b) => { b.dv += (-b.dip * 300 - b.dv * 11) * Math.min(dt, 0.03); b.dip += b.dv * Math.min(dt, 0.03); });
    live(dt, t, time); time3 = t - INTRO - CHAPTER * 3; if (time3 > 0) work(time, dt);

    squashV += (-squash * 420 - squashV * 17) * Math.min(dt, 0.03); squash = clamp(squash + squashV * Math.min(dt, 0.03), -0.16, 0.12);
    const stretch = squash;
    body.scale.set(1 - stretch * 0.5, 1 + stretch, 1 - stretch * 0.5); body.position.y = 0.31 * Math.min(0, stretch);

    specks.forEach((k, i) => {
      if (k.life > 0) { k.life -= dt; k.v.y -= 13 * dt; k.p.addScaledVector(k.v, dt); if (k.p.y < k.ground + k.size / 2) { k.p.y = k.ground + k.size / 2; k.v.set(k.v.x * 0.6, -k.v.y * 0.3, k.v.z * 0.6); } }
      const z = Math.max(0, k.size * clamp(k.life / 0.3));
      dust.setMatrixAt(i, matrix.compose(k.p, turnQ.setFromAxisAngle(facing.set(0.6, 0.8, 0), k.life * 9), sizeV.setScalar(z || 0.0001)));
    });
    dust.instanceMatrix.needsUpdate = true;
    // It looks where the pointer is, blinks, and is glad when it is in the air.
    cube.look(clamp(px, -1, 1), clamp(-py, -1, 1)); cube.blink(time % 4.1 < 0.12 ? 1 : 0); cube.mood(game.bump > 0.4 ? "wow" : poked < 0.7 || speed > 1.5 || t >= END ? "happy" : "calm");
    before = t;
    renderer.render(scene, camera);
  };
  const jump = () => {
    const u = before - INTRO - CHAPTER;
    if (u > 1.6 && u < CHAPTER - 0.05) {
      if (!game.on) Object.assign(game, { on: true, passed: -1, y: Math.max(0, you.position.y - 0.41), vy: 0, clean: 0, over: 0 });
      if (game.passed === -1) { const beat = (u + game.clock - 1.9) / JUMPS - 0.5; game.first = game.passed = Math.floor(beat + 0.45); }
      game.quiet = 0; game.want = 0;
    } else if (poked > 0.62 && before >= INTRO) { poked = 0; hear("jump"); }
  };
  return {
    resize, draw, jump,
    holding: () => game.on,
    reset: () => { Object.assign(game, { on: false, y: 0, vy: 0, clock: 0, over: 0 }); back(); before = 0; diving = -1; turned = 0; },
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

import * as THREE from "three";
import { ARRIVE, CHAPTER, END, HOPS, INTRO, LEAP, ON_BUTTON } from "@/lib/film-times";
import type { Sound } from "@/lib/sound";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/*
 * The front page scene. Everything is a function of one clock, so any moment can be shown again.
 * 0 to INTRO: the logo is built. Then four chapters of CHAPTER seconds. Then the whole logo.
 */
const INK = 0x17171b, YELLOW = 0xffd23f, WHITE = 0xffffff;
// One calm colour for each quadrant, and a deeper one for the things in it
const CALM = [0xc4dff6, 0xc3e8d3, 0xd9d1f4, 0xfbd8c3], DEEP = [0x6fabe3, 0x67c296, 0x9a89df, 0xee9370];
const SKIN = [0x8d5a3b, 0xc68a5f, 0xe8b98f, 0x5f3b28, 0xf3cda8], CLOTHES = [...DEEP, 0xffffff, 0x2b2c36, 0xf3c64b, 0x4f7fb0, 0xd96c6c];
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
export type Places = { lines: [number, number][]; button: [number, number]; size: number; region: { x: number; y: number; w: number; h: number } };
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
  const you = new THREE.Group(), body = box(0.62, 0.62, 0.62, yellow, 0.19), face = new THREE.Group();
  const eyes = [-0.115, 0.115].map((x) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.075, 6, 14), ink); m.position.set(x, 0.05, 0); m.scale.z = 0.45; face.add(m); return m; });
  face.position.z = 0.305;
  const shine = new THREE.MeshBasicMaterial({ color: WHITE });
  eyes.forEach((e) => { const g = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), shine); g.position.set(0.013, 0.035, 0.045); e.add(g); });
  // The four tiles of the logo, on its top and sides. One lights up after each chapter.
  const badges = [0, 1, 2, 3].map((n) => {
    const m = paint(0xf0bd2c, 0.5), g = new THREE.Group(), a = n % 2 ? 0.1 : -0.1, b = n < 2 ? -0.1 : 0.1;
    const plate = (x: number, y: number, z: number, w: number, h: number, d: number) => { const q = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, 0.012), m); q.position.set(x, y, z); g.add(q); };
    plate(a, 0.306, b, 0.15, 0.03, 0.15); plate(0.306, -b, -a, 0.03, 0.15, 0.15); plate(-0.306, -b, a, 0.03, 0.15, 0.15);
    body.add(g);
    return { m, on: 0 };
  });
  you.add(body, face);
  world.add(you);

  // Bits that fly up when the cube lands
  const BITS = 110, dust = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.22), new THREE.MeshStandardMaterial({ roughness: 0.5 }), BITS);
  dust.castShadow = true; dust.frustumCulled = false;
  const specks = Array.from({ length: BITS }, (_, i) => { dust.setColorAt(i, new THREE.Color([YELLOW, ...DEEP, INK][i % 6])); return { p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, size: 0, ground: 0 }; });
  let nextSpeck = 0;
  const burst = (at: THREE.Vector3, power: number, ground: number, scale = 1) => {
    for (let k = 0; k < 9; k++) {
      const s = specks[nextSpeck++ % BITS], a = (k / 9) * Math.PI * 2 + power;
      s.p.copy(at); s.p.y = ground + 0.05; s.v.set(Math.cos(a) * 2.1, 2.6 + (k % 3) * 0.9, Math.sin(a) * 2.1).multiplyScalar(power * scale ** 0.5); s.life = 0.8; s.size = (0.07 + (k % 3) * 0.03) * scale; s.ground = ground;
    }
  };
  world.add(dust);
  const party = (at: THREE.Vector3) => { for (let k = 0; k < 6; k++) burst(spare.copy(at).add(spare2.set((k % 3) - 1, 0, 0)), 1.1 + (k % 3) * 0.35, at.y, 1.2); };
  const spare = new THREE.Vector3(), spare2 = new THREE.Vector3();

  // The mesh network. Its points hang on springs, so it trails behind when the cube is fast.
  const NODES = 14, net = Array.from({ length: NODES }, (_, i) => {
    const y = 1 - ((i + 0.5) / NODES) * 2, a = i * 2.4, q = Math.sqrt(1 - y * y);
    return { home: new THREE.Vector3(Math.cos(a) * q, y, Math.sin(a) * q), p: new THREE.Vector3(), v: new THREE.Vector3() };
  });
  const pairsOf = net.flatMap((_, i) => [[i, -1], [i, (i + 1) % NODES], [i, (i + 5) % NODES]]);
  const lines = (count: number, color: number) => {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 6), 3));
    const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.4 }));
    l.frustumCulled = false; world.add(l);
    return { l, at: g.getAttribute("position") as THREE.BufferAttribute, m: l.material as THREE.LineBasicMaterial };
  };
  const threads = lines(pairsOf.length, INK), knots = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshStandardMaterial({ roughness: 0.4 }), NODES);
  net.forEach((_, i) => knots.setColorAt(i, new THREE.Color(DEEP[i % 4])));
  knots.frustumCulled = false; world.add(knots);
  let far0 = true;
  const weave = (dt: number, speed: number) => {
    const k = you.scale.x, wide = (0.66 + clamp(speed / 14) * 0.5) * k;
    for (let left = Math.min(dt, 0.05); left > 0 || far0; left -= 1 / 120) {
      const h = Math.min(Math.max(left, 0), 1 / 120);
      net.forEach((n) => {
        spare.copy(n.home).multiplyScalar(wide).add(you.position);
        if (far0 || n.p.distanceTo(spare) > 3.2 * k) { n.p.copy(spare); n.v.set(0, 0, 0); return; }
        n.v.addScaledVector(spare.sub(n.p), 230 * h).multiplyScalar(Math.exp(-13 * h)); n.p.addScaledVector(n.v, h);
      });
      far0 = false;
    }
    pairsOf.forEach(([a, b], i) => { const p = net[a].p, q = b < 0 ? you.position : net[b].p; threads.at.setXYZ(i * 2, p.x, p.y, p.z); threads.at.setXYZ(i * 2 + 1, q.x, q.y, q.z); });
    threads.at.needsUpdate = true; threads.m.opacity = 0.2 + clamp(speed / 12) * 0.5;
    net.forEach((n, i) => knots.setMatrixAt(i, matrix.compose(n.p, upright, sizeV.setScalar(you.visible ? 0.036 * k : 0.0001))));
    knots.instanceMatrix.needsUpdate = true; threads.l.visible = you.visible;
  };

  // People: students in the first world, makers, open source friends, professionals in the last
  type Person = { c: number; x: number; z: number; tall: number; hat: number; late: number; y: number; v: number; wait: number };
  const folk: Person[] = [];
  centres.forEach((_, c) => {
    const put = (x: number, z: number) => {
      const i = folk.length, dx = Math.max(0, Math.abs(x) - 0.85), dz = Math.max(0, Math.abs(z) - 0.85);
      if (Math.hypot(dx, dz) > 1.1) return;
      const k = (i * 7 + c) % 10;
      folk.push({ c, x: x + Math.sin(i * 9.1) * 0.05, z: z + Math.cos(i * 5.3) * 0.05, tall: 0.88 + ((i * 37) % 10) / 34, hat: c === 0 ? (k < 6 ? 1 : 0) : c === 1 ? (k < 6 ? 2 : 0) : c === 3 ? (k < 2 ? 3 : k < 4 ? 2 : 0) : k < 1 ? 1 : 0, late: ((i * 13) % 29) / 29, y: 0, v: 0, wait: -1 });
    };
    for (let k = 0; k < 13; k++) put(-1.56 + k * 0.26, -1.55);
    for (let k = 0; k < 10; k++) put(-1.2 + k * 0.266, -1.83);
    for (let k = 0; k < 6; k++) { put(-1.88, -1.15 + k * 0.42); put(1.88, -1.15 + k * 0.42); }
    if (c === 3) for (let k = 0; k < 5; k++) put(-0.1 + k * 0.29, 1.45 + (k % 2) * 0.16);
  });
  const crowd = (g: THREE.BufferGeometry, colors: (p: Person, i: number) => number) => {
    const m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 0.75 }), folk.length);
    folk.forEach((p, i) => m.setColorAt(i, new THREE.Color(colors(p, i))));
    m.castShadow = !small; m.frustumCulled = false; world.add(m);
    return m;
  };
  const bodyShape = new THREE.CapsuleGeometry(0.085, 0.15, 4, 10).translate(0, 0.16, 0), headShape = new THREE.SphereGeometry(0.076, 14, 12).translate(0, 0.395, 0);
  const people = [
    crowd(bodyShape, (_, i) => CLOTHES[(i * 5 + (i >> 3)) % CLOTHES.length]), crowd(headShape, (_, i) => SKIN[(i * 3 + (i >> 2)) % SKIN.length]),
    crowd(new THREE.SphereGeometry(0.083, 14, 8, 0, Math.PI * 2, 0, 1.45).rotateX(-0.35).translate(0, 0.4, -0.004), (p, i) => (p.hat === 2 ? [YELLOW, WHITE, DEEP[3]][i % 3] : p.hat === 3 ? WHITE : [0x1d1a1a, 0x3a2419, 0x6b4423][i % 3])),
    crowd(new THREE.BoxGeometry(0.21, 0.022, 0.21).rotateY(0.5).translate(0, 0.487, 0), () => 0x22232c),
  ];
  const awake = (t: number, c: number, late = 0) => spring((t - ARRIVE - 1.75 - c * 0.16 - late * 0.4) / 0.6);
  const cheer = (c: number, at: THREE.Vector3 | null, power: number) => folk.forEach((p) => { if (p.c === c && p.wait < 0 && p.y === 0) p.wait = at ? Math.hypot(centres[c][0] + p.x - at.x, centres[c][2] + p.z - at.z) * 0.07 : p.late * 0.35; if (p.c === c) p.v = p.y === 0 ? (1.1 + p.late) * power : p.v; });
  const live = (dt: number, t: number, time: number) => {
    folk.forEach((p, i) => {
      if (p.wait >= 0) { p.wait -= dt; if (p.wait < 0) p.y = 0.001; }
      if (p.wait < 0 && p.y > 0) { p.v -= 9 * dt; p.y += p.v * dt; if (p.y <= 0) { p.y = 0; p.v = 0; } }
      const s = Math.max(0.0001, awake(t, p.c, p.late)) * p.tall, lean = Math.sin(time * 1.7 + i * 1.3) * 0.06;
      matrix.compose(spare.set(centres[p.c][0] + p.x, p.y, centres[p.c][2] + p.z), turnQ.setFromAxisAngle(spare2.set(0, 0, 1), lean), sizeV.setScalar(s));
      people.forEach((m, k) => m.setMatrixAt(i, k === 3 && p.hat !== 1 ? nothing : matrix));
    });
    people.forEach((m) => { m.instanceMatrix.needsUpdate = true; });
  };
  const nothing = new THREE.Matrix4().makeScale(0, 0, 0);

  // Small things that make each quadrant a place
  const places = centres.map(([x, , z]) => { const g = new THREE.Group(); g.position.set(x, 0, z); world.add(g); return g; });
  const leaf = paint(0x5fb587, 0.1), bark = paint(0x9a6b4a, 0.1);
  const tree = (c: number, x: number, z: number, k: number) => { const g = new THREE.Group(), a = box(0.08, 0.3, 0.08, bark, 0.03), b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 3), leaf); a.position.y = 0.15; b.position.y = 0.47; b.scale.y = 1.15; b.castShadow = true; g.add(a, b); g.scale.setScalar(k); g.position.set(x, 0, z); places[c].add(g); };
  tree(0, 1.84, 1.02, 0.85); tree(1, -1.6, 1.42, 1); tree(1, 1.62, 1.35, 0.8); tree(2, -1.62, 1.4, 1.15); tree(3, 1.5, 1.5, 0.6);
  [[0.5, 0.1, 0.34, DEEP[3]], [0.44, 0.1, 0.3, DEEP[1]]].forEach(([w, h, d, color], i) => { const b = box(w, h, d, paint(color, 0.3), 0.03); b.position.set(-1.2, 0.05 + i * 0.1, 1.74); b.rotation.y = i * 0.3 - 0.2; places[0].add(b); });
  const clouds = [[-1.2, 2.75, -1.6, 1], [1.5, 3.0, -1.7, 0.8]].map(([x, y, z, k]) => { const g = new THREE.Group(); [[0, 0, 0.3], [0.32, -0.04, 0.23], [-0.33, -0.05, 0.22]].forEach(([a, b, q]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(q, 18, 14), white); m.position.set(a, b, 0); m.scale.y = 0.8; g.add(m); }); g.scale.setScalar(k); g.position.set(x, y, z); places[1].add(g); return g; });
  const friends = folk.filter((p) => p.c === 2).filter((_, i) => i % 2 === 0), links = lines(friends.length, 0x7a67d0);

  // 1. Learn: two skills meet and become a third thing
  const pairs = [["Sales", "Follow-ups, written"], ["Python", "An agent, built"], ["Law", "Contracts, checked"]].map(([a, b], i) => {
    const left = sign(a, 1.45, 1.6, 1, paint([DEEP[3], WHITE, DEEP[2]][i], 0.35), "#17171b", 0.36, 0.44), out = sign(b, 3.3, 0.72, 0.6, yellow, "#17171b", 0.34);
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
  const track = box(3.7, 0.1, 1.1, white, 0.05);
  track.position.set(0, 0.05, 0.55);
  sets[1].add(says, track);
  const hurdles = Array.from({ length: 4 }, (_, i) => { const h = box(0.28, 0.5, 0.9, paint(DEEP[i], 0.4), 0.1); sets[1].add(h); return h; });
  // The finish line
  const gate = new THREE.Group();
  [-0.62, 0.62].forEach((z) => { const p = box(0.12, 1.7, 0.12, ink, 0.04); p.position.set(0, 0.85, z); gate.add(p); });
  for (let k = 0; k < 14; k++) { const q = box(0.06, 0.18, 0.18, (k + Math.floor(k / 7)) % 2 ? white : ink, 0.01); q.position.set(0, 1.5 + (k < 7 ? 0 : 0.18), -0.54 + (k % 7) * 0.18); gate.add(q); }
  gate.rotation.y = 0.75;
  sets[1].add(gate);

  // 3. Share: a big thing made by many people, with one piece missing
  const many = new THREE.Group();
  sets[2].add(many);
  const gap = 0.7;
  const many4 = [...DEEP.map((d) => paint(d, 0.4)), white];
  const bits: { mesh: THREE.Mesh; to: V3; from: V3; at: number }[] = [];
  for (let i = 0; i < 27; i++) {
    const x = (i % 3) - 1, y = (Math.floor(i / 3) % 3) - 1, z = Math.floor(i / 9) - 1;
    if (x === 1 && y === 1 && z === 1) continue;
    const mesh = box(0.64, 0.64, 0.64, many4[(i * 3 + Math.floor(i / 9)) % 5], 0.12);
    many.add(mesh);
    const a = i * 2.4;
    bits.push({ mesh, to: [x * gap, y * gap, z * gap], from: [Math.cos(a) * 3.2, 2.5 + (i % 5) * 0.7, Math.sin(a) * 3.2], at: 0.7 + (y + 1) * 0.45 + (i % 9) * 0.05 });
  }
  const merged = sign("Merged", 1.9, 0.62, 0.3, ink, "#ffffff", 0.34);
  const summer = sign("Google Summer of Code", 3.7, 0.7, 0.3, ink, "#ffffff", 0.3);
  summer.position.set(0, 3.0, -1.3);
  sets[2].add(merged, summer);

  // 4. Earn: steps, and the last one is your own
  const names = ["Mercor", "micro1", "Google", "OpenAI", "Anthropic", "Yours"], LASTBAR = names.length - 1, WIDE = 0.64;
  const steps = names.map((name, i) => {
    const h = 0.95 + i * 0.33, g = new THREE.Group(), last = i === LASTBAR, color = new THREE.Color(DEEP[0]).lerp(new THREE.Color(DEEP[1]), i / 4);
    const b = box(WIDE - 0.05, h, 0.95, last ? ink : paint(color.getHex(), 0.4), 0.09);
    b.position.y = h / 2;
    const l = label(name, 1.3, 0.5, last ? "#ffffff" : "#17171b", 0.62);
    l.rotation.z = Math.PI / 2; l.scale.setScalar(Math.min(1, (h - 0.1) / 1.25)); l.position.set(0, h - 0.1 - 0.65 * l.scale.x, 0.482);
    g.add(b, l); g.position.set((i - LASTBAR / 2) * WIDE, 0, 0.1);
    sets[3].add(g);
    return { g, h, dip: 0, dv: 0 };
  });
  const HOP3 = 0.68;

  const local = (c: number, p: V3): V3 => [centres[c][0] + p[0], p[1], centres[c][2] + p[2]];
  const TURN = -0.5; // how far the big cube turns once it is complete
  const JUMPS = 0.9;
  // The game. While someone plays, the film waits.
  const game = { on: false, y: 0, vy: 0, clock: 0, quiet: 0, clean: 0, first: 0, passed: 0, bump: 0, want: 9, over: 0 };
  const GOAL = 10;
  /** Where the cube is inside a chapter, u seconds after it began. */
  const youIn = (c: number, u: number): { p: V3; r: V3 } => {
    if (c === 0) {
      const k = (u - 1.3) / 1.65, n = k - Math.floor(clamp(k, 0, 2)), hop = clamp((n - 0.12) / 0.36);
      const y = 1.91 + (n < 1 ? toss(hop) * 1.3 : 0);
      return { p: local(0, [0, y, -0.1]), r: [0, hop * Math.PI * 2, 0] };
    }
    if (c === 1) {
      const n = u < 1.9 ? 0 : ((u + game.clock - 1.9) / JUMPS) % 1, up = clamp((n - 0.12) / 0.76);
      if (game.on) return { p: local(1, [-0.7 - game.bump * 0.25, 0.41 + game.y, 0.55]), r: [0, 0, game.y > 0 ? -ease(clamp(0.5 - game.vy / 13)) * Math.PI * 2 : game.bump * 0.5] };
      return { p: local(1, [-0.7, 0.41 + toss(up) * 1.05, 0.55]), r: [0, 0, -ease(up) * Math.PI * 2] };
    }
    if (c === 2) {
      const f = clamp((u - 2.9) / 0.85), turn = ease((u - 4.1) / 1.8) * TURN;
      const s: V3 = [gap * Math.cos(turn) + gap * Math.sin(turn), 1.06 + gap, -gap * Math.sin(turn) + gap * Math.cos(turn)];
      return { p: local(2, arc([1.55, 0.31, 1.5], s, f, 1.3)), r: [f * Math.PI * 2, turn, 0] };
    }
    const k = clamp((u - 1.7) / HOP3, 0, LASTBAR), i = Math.min(LASTBAR - 1, Math.floor(k)), f = clamp((k - i) / 0.8);
    const at = (n: number): V3 => [(n - LASTBAR / 2) * WIDE, steps[n].h + 0.31 - steps[n].dip, 0.1];
    return { p: local(3, arc(at(i), at(i + 1), f, 0.85)), r: [0, 0, -f * Math.PI * 2] };
  };

  const show = (o: THREE.Object3D, s: number) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(s, 0.002)); };
  const calm = CALM.map((c) => new THREE.Color(c)), pure = new THREE.Color(WHITE);
  const pose = (t: number, idle: number) => {
    // The small cube unfolds into the black base, in slow motion, and then into four tiles.
    const g = clamp((t - ARRIVE - 0.12) / 1.25), wide = mix(0.075, 1, g < 0.5 ? 2 * g * g : 1 - (-2 * g + 2) ** 2 / 2);
    base.visible = t > ARRIVE; base.scale.set(wide, mix(0.35, 1, wide), wide);
    tiles.forEach((tile, i) => {
      const f = clamp((t - ARRIVE - 0.85 - i * 0.14) / 0.85), e = 1 - (1 - f) ** 3, [x, , z] = centres[i];
      tile.visible = f > 0; tile.scale.setScalar(mix(0.12, 1, e));
      tile.position.set(x * e, toss(f) * 1.5 + (1 - e) * 0.3, z * e); tile.rotation.set((1 - e) * Math.PI * (z > 0 ? 1 : -1), 0, (1 - e) * Math.PI * (x > 0 ? -1 : 1) * 0.5);
      (tile.material as THREE.MeshPhysicalMaterial).color.copy(calm[i]).lerp(pure, 1 - clamp((t - ARRIVE - 1.7 - i * 0.16) / 0.7));
      show(places[i], awake(t, i));
    });
    clouds.forEach((c, i) => { c.position.x += Math.sin(t * 0.7 + i * 2 + idle * 0.5) * 0.0016; });
    const u = (c: number) => t - INTRO - c * CHAPTER;

    const a = u(0);
    const pair = a >= 1.1 ? Math.min(2, Math.floor((a - 1.3) / 1.65)) : -1;
    pairs.forEach(({ left, out }, i) => {
      const on = i === Math.max(0, pair) && a > 0.8, s = i === 0 ? a - 0.8 : a - 1.3 - i * 1.65;
      left.visible = on; out.visible = false;
      if (!on) return;
      const k = clamp((a - 1.3 - i * 1.65) / 1.65);
      left.scale.setScalar(Math.max(0.002, spring(s / 0.45)));
      left.position.set(mix(-1.05, -0.74, ease((k - 0.28) / 0.2)), 0.8, -0.1);
      const o = i < 2 ? (k > 0.94 ? 0 : spring((k - 0.46) / 0.3)) : spring((k - 0.46) / 0.3);
      show(out, o); out.position.set(0, 0.36, 1.12);
    });
    const kk = clamp((a - 1.3 - Math.max(0, pair) * 1.65) / 1.65);
    show(ai, spring((a - 0.9) / 0.45)); ai.position.set(mix(1.05, 0.74, ease((kk - 0.28) / 0.2)), 0.8, -0.1);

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

    const s = u(2), turn = ease((s - 4.1) / 1.8) * TURN, done = s > CHAPTER;
    const after = Math.max(0, s - 3.75), jolt = s > 3.75 ? 1 + 0.42 * Math.exp(-5 * after) * Math.abs(Math.sin(after * 11)) : 1;
    many.position.y = 1.06; many.rotation.y = turn; many.scale.setScalar(1);
    bits.forEach(({ mesh, to, from, at }) => { const f = ease((s - at) / 0.75); mesh.visible = f > 0; mesh.position.set(...arc(from, to, f, 0.6)); if (f === 1) mesh.position.multiplyScalar(jolt); mesh.rotation.set((1 - f) * 4, (1 - f) * 3, 0); });
    show(merged, spring((s - 4.2) / 0.5)); show(summer, t >= END ? 0 : spring((s - 0.9) / 0.5)); merged.position.set(0, 0.31, 1.68);

    friends.forEach((p, i) => {
      const f = s > CHAPTER ? 0 : ease((s - 1 - i * 0.07) / 0.6), x = centres[2][0] + p.x, z = centres[2][2] + p.z, y = 0.42 + p.y;
      links.at.setXYZ(i * 2, x, y, z); links.at.setXYZ(i * 2 + 1, mix(x, centres[2][0], f), mix(y, 1.06, f), mix(z, centres[2][2], f));
    });
    links.at.needsUpdate = true; links.l.visible = s > 1 && s < CHAPTER; links.m.opacity = 0.55;

    const e = u(3);
    steps.forEach(({ g }, i) => { const f = spring((e - 0.6 - Math.max(0, i * HOP3 - 0.1)) / 0.7); g.visible = f > 0; g.scale.set(1, Math.max(0.002, f), 1); g.position.y = -steps[i].dip; });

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
      if (v < MOVE) { const to = youIn(c, MOVE); now = { p: land(from.p, to.p, v / MOVE, 2.4), r: [ease(v / MOVE / 0.8) * Math.PI * 2, 0, 0] }; }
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
  const whole = (idle: number): Shot => ({ at: [0, 0.3, 0], r: 6.35, yaw: -0.42 + Math.sin(idle * 0.35) * 0.16, pitch: 0.86 });
  const shots: Shot[] = [
    { at: [-TILE, 1.05, -TILE], r: 2.85, yaw: -0.3, pitch: 0.55 }, { at: [TILE, 0.95, -TILE], r: 2.8, yaw: 0.3, pitch: 0.42 },
    { at: [-TILE, 1.45, TILE], r: 3.05, yaw: -0.38, pitch: 0.5 }, { at: [TILE, 1.5, TILE], r: 3.05, yaw: 0.24, pitch: 0.3 },
  ];
  const drift = (s: Shot, v: number): Shot => ({ ...s, yaw: s.yaw * (1 - v / 5), r: s.r - v * 0.03 });
  const between = (a: Shot, b: Shot, f: number): Shot => ({
    at: [0, 1, 2].map((i) => mix(a.at[i], b.at[i], f)) as V3, r: mix(a.r, b.r, f) + Math.sin(Math.PI * f) * 1.6, yaw: mix(a.yaw, b.yaw, f), pitch: mix(a.pitch, b.pitch, f) + Math.sin(Math.PI * f) * 0.12,
  });
  const shotAt = (t: number, idle: number): Shot => {
    if (t < INTRO) { const f = ease((t - ARRIVE - 0.1) / 1.9); return { ...whole(0), at: [0, mix(0.31, 0.3, f), 0], yaw: mix(-1.15, -0.42, f), pitch: mix(0.5, 0.86, f), r: mix(2.5, 6.35, f) }; }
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
  const open = (t: number) => {
    if (!spots) return;
    const { lines, button, size } = spots, times = [1.06, ...HOPS, ON_BUTTON];
    const points: [number, number][] = [[-size, -size], ...lines.map(([x, y]): [number, number] => [x + size * 0.75, y - size / 2]), [button[0], button[1] - size / 2]];
    camera.getWorldDirection(facing);
    const perPixel = (2 * spot.set(0, 0.31, 0).sub(camera.position).dot(facing) * Math.tan((camera.fov * Math.PI) / 360)) / H;
    const hits: [number, number][] = [];
    let x: number, y: number, big = (size * perPixel) / 0.62, roll = 0;
    if (t < times[0]) {
      // A look around the corner first
      const f = ease((t - 0.2) / 0.3) * (1 - ease((t - 0.82) / 0.2));
      x = mix(-size, size * 0.3, f); y = mix(-size, size * 0.36, f); roll = -0.75 + Math.sin(t * 9) * 0.06;
    } else if (t < LEAP) {
      const k = clamp(times.findLastIndex((v) => v <= t), 0, 5), done = k === 5, f = done ? 1 : (t - times[k]) / (times[k + 1] - times[k]);
      const a = points[done ? 4 : k], b = points[done ? 5 : k + 1];
      x = mix(a[0], b[0], f); y = k ? mix(a[1], b[1], f) - toss(f) * size * 1.35 : mix(a[1], b[1], f * f);
      roll = done ? 0 : ease(f) * (b[0] < a[0] ? 1 : -1) * Math.PI * 2;
      HOPS.forEach((at, n) => { if (passed(t, at)) hits.push([1, n]); });
      if (passed(t, ON_BUTTON)) hits.push([1.1, 4]);
    } else {
      const f = slowly((t - LEAP) / (ARRIVE - LEAP)), to = toPixel(spot.set(0, 0.31, 0).clone());
      const from = [button[0], button[1] - size / 2], peak = Math.max(0, (from[1] + to[1]) / 2 - size * 1.4);
      x = mix(from[0], to[0], f); y = mix(from[1], to[1], f) - toss(f) * peak;
      big = mix(big, 1, f * f * (3 - 2 * f)); roll = -f * Math.PI * 4;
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
    body.castShadow = t > ARRIVE - 0.35; // there is no floor under the headline
    hits.forEach(([power, n]) => hit(power, n));
  };
  const hit = (power: number, n: number, sound: Sound = "land") => {
    squashV -= 9 * power; shake = Math.max(shake, 0.05 * power);
    const s = you.scale.x;
    burst(you.position, clamp(power, 0.5, 1.3), you.position.y - 0.31 * s, s);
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

  const deep = DEEP.map((d) => new THREE.Color(d)), wasAt = new THREE.Vector3();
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

    if (t < INTRO) open(t); else body.castShadow = true;
    poked += dt;
    if (poked < 0.62) { you.position.y += Math.sin((Math.PI * poked) / 0.62) * 1.35 * you.scale.x; you.rotateY(ease(poked / 0.62) * Math.PI * 2); }
    // Every landing after the opening is felt: squash, bits, sound, letters.
    const y = you.position.y, speed = dt ? (y - wasY) / dt : 0;
    if (t >= INTRO + 0.1 && dt && wasV < -2.2 && speed > wasV * 0.35) {
      const n = c === 3 ? clamp(Math.round((v - 1.7) / HOP3), 0, LASTBAR) : 0;
      if (c === 3 && v > 1.5) steps[n].dv += 2.6;
      if (c === 3 && n === LASTBAR && v > 1.7) { party(you.position); cheer(3, null, 1.6); hear("merge"); }
      hit(clamp(-wasV / 8, 0.35, 1), n, c === 3 && v < 5.8 && poked > 0.8 ? "step" : "land");
    }
    wasY = y; wasV = speed;
    [0, 1, 2].forEach((i) => { if (passed(t, INTRO + 1.3 + i * 1.65 + 0.46 * 1.65)) hear("join", 1, i); });
    if (passed(t, INTRO + CHAPTER * 2 + 3.8)) { hear("merge"); shake = 0.1; party(you.position); cheer(2, null, 1.7); }

    steps.forEach((b) => { b.dv += (-b.dip * 300 - b.dv * 11) * Math.min(dt, 0.03); b.dip += b.dv * Math.min(dt, 0.03); });
    badges.forEach((b, i) => { const on = t > INTRO + CHAPTER * (i + 1) - 1.2 ? 1 : 0; b.on += (on - b.on) * Math.min(1, dt * 6); b.m.color.setHex(0xf0bd2c).lerp(deep[i], b.on); });
    live(dt, t, time);
    const pace = dt ? spare.copy(you.position).sub(wasAt).length() / dt / you.scale.x : 0;
    wasAt.copy(you.position); weave(dt, pace);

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
      if (!game.on) Object.assign(game, { on: true, passed: -1, y: Math.max(0, you.position.y - 0.41), vy: 0, clean: 0, over: 0 });
      if (game.passed === -1) { const beat = (u + game.clock - 1.9) / JUMPS - 0.5; game.first = game.passed = Math.floor(beat + 0.45); }
      game.quiet = 0; game.want = 0;
    } else if (poked > 0.62 && before >= INTRO) { poked = 0; hear("jump"); }
  };
  return {
    resize, draw, jump,
    holding: () => game.on,
    reset: () => { Object.assign(game, { on: false, y: 0, vy: 0, clock: 0, over: 0 }); back(); before = 0; diving = -1; far0 = true; badges.forEach((b) => { b.on = 0; }); },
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

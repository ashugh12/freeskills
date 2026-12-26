import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createMascot } from "@/lib/mascot3d";

export type Mood = "calm" | "happy" | "point" | "busy" | "down";
/** One small cube on the page. `y` is height, `s` is how squashed it is: both are springs, so it moves like jelly. */
type Cube = { canvas: HTMLCanvasElement; pen: CanvasRenderingContext2D; size: number; mood: Mood; y: number; vy: number; s: number; vs: number; yaw: number; roll: number; wait: number; blink: number; joy: number; seen: boolean; stale: boolean };
/** The canvas is larger than the cube, so that it has room to jump. */
export const WIDE = 1.7, HIGH = 1.9;

/** All small cubes share one 3D renderer. Each one is drawn in turn and copied to its own canvas. */
function createStudio() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(renderer), camera = new THREE.PerspectiveCamera(16, WIDE / HIGH, 0.1, 100);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.7;
  const sun = new THREE.DirectionalLight(0xffffff, 2.4); sun.position.set(-4, 8, 7); const lamp = new THREE.DirectionalLight(0xffffff, 1.5); lamp.position.set(7, 3, 6); scene.add(sun, lamp);
  camera.position.z = HIGH / 2 / Math.tan((camera.fov * Math.PI) / 360);
  const me = createMascot(0.8), holder = new THREE.Group(); holder.rotation.order = "ZXY"; holder.add(me.group); scene.add(holder);
  const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d")!, fade = g.createRadialGradient(64, 64, 4, 64, 64, 62); fade.addColorStop(0, "rgba(0,0,0,.8)"); fade.addColorStop(0.35, "rgba(0,0,0,.42)"); fade.addColorStop(0.65, "rgba(0,0,0,.12)"); fade.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = fade; g.fillRect(0, 0, 128, 128);
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); shade.renderOrder = -1; scene.add(shade);
  const cubes = new Set<Cube>(), still = matchMedia("(prefers-reduced-motion: reduce)"), floor = -HIGH / 2 + 0.1, look = { x: 0, y: 0 };
  let raf = 0, last = 0, wide = 0, odd = false;
  const paint = (q: Cube) => {
    const w = Math.round(q.size * WIDE * Math.min(2, devicePixelRatio)), h = Math.round(q.size * HIGH * Math.min(2, devicePixelRatio));
    if (q.canvas.width !== w || q.canvas.height !== h) { q.canvas.width = w; q.canvas.height = h; }
    if (w > wide) { wide = w; renderer.setPixelRatio(1); renderer.setSize(w, Math.round((w * HIGH) / WIDE), false); }
    const b = q.canvas.getBoundingClientRect(), dx = look.x - b.left - b.width / 2, dy = look.y - b.top - b.height * 0.6, tall = 1 - q.s, fat = 1 + q.s * 0.55;
    q.yaw += (Math.max(-0.5, Math.min(0.5, dx / 700)) - q.yaw) * 0.09;
    holder.position.set(0, floor + 0.44 * tall + q.y, 0); holder.rotation.set(0.3, q.yaw, q.roll); me.group.scale.set(fat, tall, (fat + 1) / 2);
    me.look(Math.max(-1, Math.min(1, dx / 160)), Math.max(-1, Math.min(1, -dy / 160))); me.blink(q.mood === "down" ? 0.86 : q.blink > 0 ? 1 : 0); me.mood(q.y > 0.3 || q.mood === "busy" || q.mood === "down" ? "wow" : q.joy > 0 || q.mood === "happy" ? "happy" : "calm");
    const up = Math.max(0.25, 1 - q.y * 1.3); shade.position.set(0, floor - 0.02, -0.1); shade.scale.set(1.25 * (1.1 - up * 0.1), 0.2, 1); shade.material.opacity = 0.8 * up;
    renderer.setViewport(0, 0, w, h); renderer.setScissorTest(false); renderer.clear(); renderer.render(scene, camera);
    q.pen.clearRect(0, 0, w, h); q.pen.drawImage(renderer.domElement, 0, renderer.domElement.height - h, w, h, 0, 0, w, h); q.stale = false; q.canvas.dataset.ready = "true";
  };
  const hop = (q: Cube, power: number) => { if (q.y <= 0.001) { q.vs = -3 * power; q.vy = 2.7 * power; } };
  const live = (q: Cube, dt: number) => {
    q.wait -= dt; q.blink -= dt; q.joy -= dt; if (q.blink < -3.6 - q.size / 60) q.blink = 0.12;
    if (q.wait < 0) { q.wait = q.mood === "happy" ? 1.3 : q.mood === "busy" ? 0.5 : 4 + Math.random() * 4; if (q.mood !== "down") hop(q, q.mood === "busy" ? 0.3 : q.mood === "happy" ? 0.75 : 0.5 + Math.random() * 0.25); }
    for (let t = dt; t > 0; t -= 1 / 120) {
      const h = Math.min(t, 1 / 120);
      if (q.y > 0 || q.vy > 0) { q.vy -= 11 * h; q.y += q.vy * h; if (q.y <= 0) { q.vs += Math.min(4.6, -q.vy * 1.5); q.y = 0; q.vy = 0; } }
      q.vs += (-q.s * 230 - q.vs * 10) * h; q.s = Math.max(-0.22, Math.min(0.3, q.s + q.vs * h));
    }
    q.roll += ((q.mood === "down" ? 0.22 : 0) - q.roll) * 0.08;
  };
  const frame = (now: number) => {
    raf = 0; const dt = Math.min(0.05, (now - (last || now)) / 1000), move = !still.matches; odd = !odd; let on = false;
    last = now;
    for (const q of cubes) { if (!q.seen) continue; on = true; if (move) live(q, dt); if (q.stale || (move && (odd || q.y > 0 || Math.abs(q.s) > 0.01))) paint(q); }
    if (on && move) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };
  addEventListener("pointermove", (e) => { look.x = e.clientX; look.y = e.clientY; }, { passive: true });
  const eye = new IntersectionObserver((list) => { for (const e of list) for (const q of cubes) if (q.canvas === e.target) { q.seen = e.isIntersecting; q.stale = true; } wake(); }, { rootMargin: "40px" });
  return {
    add(canvas: HTMLCanvasElement, size: number, mood: Mood) {
      const q: Cube = { canvas, pen: canvas.getContext("2d")!, size, mood, y: 0, vy: 0, s: 0, vs: 0, yaw: -0.35, roll: 0, wait: 0.5 + Math.random(), blink: -1, joy: 0, seen: false, stale: true };
      cubes.add(q); eye.observe(canvas);
      return { mood(m: Mood) { if (m === q.mood) return; q.mood = m; q.stale = true; if (m === "happy") { q.joy = 1.6; hop(q, 1); } wake(); }, remove() { eye.unobserve(canvas); cubes.delete(q); } };
    },
  };
}
let studio: ReturnType<typeof createStudio> | undefined;
export const cubeStudio = () => (studio ??= createStudio());

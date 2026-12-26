import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Soft, World } from "@/lib/jelly";
import { createMascot, satin, type Mascot } from "@/lib/mascot3d";

/** Draws the soft world in 3D: one unit is 100 pixels, and a body stands exactly where the physics says. */
export function createBuddies(canvas: HTMLCanvasElement, world: World) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(renderer), env = pmrem.fromScene(new RoomEnvironment(), 0.04), camera = new THREE.PerspectiveCamera(16, 1, 0.1, 200);
  scene.environment = env.texture; scene.environmentIntensity = 0.7;
  const sun = new THREE.DirectionalLight(0xffffff, 2.4); sun.position.set(-4, 8, 7); scene.add(sun);
  // A second, softer lamp from the right, so the far side is never muddy.
  const lamp = new THREE.DirectionalLight(0xffffff, 1.5); lamp.position.set(7, 3, 6); scene.add(lamp);
  const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d")!, fade = g.createRadialGradient(64, 64, 4, 64, 64, 62); fade.addColorStop(0, "rgba(0,0,0,.9)"); fade.addColorStop(0.3, "rgba(0,0,0,.55)"); fade.addColorStop(0.62, "rgba(0,0,0,.17)"); fade.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = fade; g.fillRect(0, 0, 128, 128);
  const blot = new THREE.CanvasTexture(c), flat = new THREE.PlaneGeometry(1, 1);
  type Thing = { b: Soft; holder: THREE.Group; inner: THREE.Object3D; face?: Mascot; shade: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>; yaw: number };
  const things: Thing[] = [];
  const make = (b: Soft): Thing => {
    const r = b.r / 100, holder = new THREE.Group(); let inner: THREE.Object3D, face: Mascot | undefined; holder.rotation.order = "ZXY";
    if (b.person) { face = createMascot(r * 1.72, b.color); inner = face.group; }
    else inner = new THREE.Mesh(b.look === "ball" ? new THREE.SphereGeometry(r * 0.96, 48, 32) : new RoundedBoxGeometry(r * 1.62, r * 1.62, r * 1.62, 8, r * 0.3), satin(b.color));
    holder.add(inner); scene.add(holder);
    const shade = new THREE.Mesh(flat, new THREE.MeshBasicMaterial({ map: blot, transparent: true, depthWrite: false })); shade.renderOrder = -1; scene.add(shade);
    return { b, holder, inner, face, shade, yaw: -0.4 };
  };
  let W = 1, H = 1;
  return {
    resize(w: number, h: number) { W = w; H = h; renderer.setPixelRatio(Math.min(2, devicePixelRatio)); renderer.setSize(w, h, false); camera.aspect = w / h; camera.position.z = h / 200 / Math.tan((camera.fov * Math.PI) / 360); camera.updateProjectionMatrix(); },
    draw(look: { x: number; y: number }) {
      for (const b of world.bodies) if (!things.some((t) => t.b === b)) things.push(make(b));
      for (const t of things) {
        const { b, holder, inner, face, shade } = t, dx = look.x - b.x, dy = look.y - b.y, far = Math.hypot(dx, dy) || 1;
        holder.position.set((b.x - W / 2) / 100, (H / 2 - b.y + b.r * 0.09) / 100, 0);
        t.yaw += ((b.person ? Math.max(-0.5, Math.min(0.5, dx / 700)) : -0.55) - t.yaw) * 0.09;
        holder.rotation.set(b.look === "ball" ? 0 : 0.3, b.look === "ball" ? 0 : t.yaw, -b.a); const sx = b.person ? b.sx : 1 + (b.sx - 1) * 0.5, sy = b.person ? b.sy : 1 + (b.sy - 1) * 0.5; inner.scale.set(sx, sy, (sx + 1) / 2);
        if (face) { face.look(Math.max(-1, Math.min(1, dx / 160)), Math.max(-1, Math.min(1, -dy / 160))); face.blink(b.blink > 0 && !b.held ? 1 : 0); face.mood(b.held || b.speed() > 620 ? "wow" : b.joy > 0 ? "happy" : "calm"); void far; }
        const under = world.solids.find((s) => b.x > s.x && b.x < s.x + s.w && b.y < s.y), up = Math.max(0, (under ? under.y : world.h) - b.y - b.r), k = Math.max(0.2, 1 - up / 280);
        shade.visible = !under; shade.position.set(holder.position.x, (H / 2 - world.h - 1) / 100, -b.r / 300); shade.scale.set((b.r / 100) * 3 * (1.1 - k * 0.15), (b.r / 100) * 0.5, 1); shade.material.opacity = 0.85 * k;
      }
      renderer.render(scene, camera);
    },
    dispose() { scene.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } }); blot.dispose(); env.dispose(); pmrem.dispose(); renderer.dispose(); },
  };
}

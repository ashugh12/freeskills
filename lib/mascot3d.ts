import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const VIOLET = 0xa89de0, LIGHT = 0xd9d2f4, INK = 0x14151a, WHITE = 0xffffff;
export type Mood = "calm" | "happy" | "wow";
export type Mascot = { group: THREE.Group; look(x: number, y: number): void; blink(shut: number): void; mood(m: Mood): void };

/** The satin skin of our cube: soft light on the faces, a clean highlight on the round edges. */
export const satin = (color: number) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.46, clearcoat: 0.32, clearcoatRoughness: 0.3, sheen: 0.35, sheenRoughness: 0.5, sheenColor: new THREE.Color(0xffffff) });

/** One cube for the whole site. Its side is `size`, its face looks along z. */
export function createMascot(size: number, color = VIOLET): Mascot {
  const group = new THREE.Group(), k = size, front = k / 2, face = new THREE.Group(), black = new THREE.MeshPhysicalMaterial({ color: INK, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06 }), glint = new THREE.MeshBasicMaterial({ color: WHITE });
  const body = new THREE.Mesh(new RoundedBoxGeometry(k, k, k, 12, k * 0.2), satin(color)); body.castShadow = body.receiveShadow = true;
  const ball = new THREE.SphereGeometry(1, 40, 28), eyes = [-1, 1].map((q) => {
    const eye = new THREE.Group(), pupil = new THREE.Mesh(ball, black), dot = new THREE.Mesh(ball, glint), low = new THREE.Mesh(ball, glint);
    pupil.scale.set(k * 0.075, k * 0.108, k * 0.03); dot.scale.setScalar(k * 0.024); dot.position.set(k * 0.024, k * 0.046, k * 0.026); low.scale.setScalar(k * 0.011); low.position.set(-k * 0.022, -k * 0.04, k * 0.027);
    eye.add(pupil, dot, low); eye.position.x = q * k * 0.185; face.add(eye); return eye;
  });
  const arc = (r: number, a: number) => { const g = new THREE.TorusGeometry(k * r, k * 0.017, 14, 40, a); g.rotateZ(-Math.PI / 2 - a / 2); return g; };
  const mouths: Record<Mood, THREE.Mesh> = { calm: new THREE.Mesh(arc(0.085, 1.9), black), happy: new THREE.Mesh(arc(0.12, 2.5), black), wow: new THREE.Mesh(ball, black) };
  mouths.calm.position.y = -k * 0.075; mouths.happy.position.y = -k * 0.07; mouths.wow.scale.set(k * 0.042, k * 0.055, k * 0.018); mouths.wow.position.y = -k * 0.17;
  Object.values(mouths).forEach((m) => { m.visible = m === mouths.calm; face.add(m); });
  face.position.set(0, k * 0.05, front - k * 0.002); group.add(body, face);
  return {
    group,
    look: (x, y) => { face.position.x = x * k * 0.045; face.position.y = k * 0.05 + y * k * 0.04; },
    blink: (shut) => eyes.forEach((e) => { e.scale.y = Math.max(0.08, 1 - shut); }),
    mood: (m) => (Object.keys(mouths) as Mood[]).forEach((n) => { mouths[n].visible = n === m; }),
  };
}

import { back, type Block, type C, cl } from "./kit";

/** `long` is one round in seconds. `still` is the moment that shows it best when nothing moves. */
export type Scene = { long: number; still: number; draw: (c: C, t: number, own: Record<string, string>) => void };

/** The lamp of the 3D scenes. Each part knows from where it flies in. */
export const lamp: (Block & { from: [number, number, number] })[] = [
  { at: [0, -58, 0], size: [84, 12, 84], color: [58, 54, 78], from: [0, -160, 120] }, { at: [0, -48, 0], size: [30, 10, 30], color: [185, 175, 230], from: [180, -20, 0] },
  { at: [0, -10, 0], size: [9, 70, 9], color: [90, 84, 120], from: [-200, 60, 40] }, { at: [0, 28, 0], size: [18, 16, 18], color: [185, 175, 230], from: [60, 200, -80] },
  { at: [26, 40, 0], size: [54, 8, 9], color: [90, 84, 120], from: [220, 120, 60] }, { at: [56, 34, 0], size: [44, 26, 44], color: [143, 131, 204], from: [120, 220, 100] }, { at: [56, 18, 0], size: [20, 8, 20], color: [250, 246, 220], from: [120, -180, -100] },
];
export const flying = (p: (i: number) => number): Block[] => lamp.map((b, i) => { const q = 1 - back(cl(p(i))); return { ...b, at: b.at.map((v, k) => v + b.from[k] * q) as [number, number, number] }; });

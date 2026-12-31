import { partA } from "./a";
import { partB } from "./b";
import { partC } from "./c";
import type { Piece } from "./kit";

export const pieces: Piece[] = [...partA, ...partB, ...partC];
export const pieceOf = (id: string) => pieces.find((p) => p.id === id);

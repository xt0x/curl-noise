import type { Vec4 } from "./types";

export const DIFF_STEP_SCALE = 1e-4;

export const PERLIN4_OFFSETS: ReadonlyArray<Vec4> = Object.freeze([
	Object.freeze({ x: 0, y: 0, z: 0, w: 0 }),
	Object.freeze({ x: 37, y: 61, z: 17, w: 29 }),
	Object.freeze({ x: 113, y: 19, z: 73, w: 47 }),
]);

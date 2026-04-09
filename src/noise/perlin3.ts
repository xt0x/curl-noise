import { lerp, perlinFade } from "../math/numeric";
import { buildPermutationTable } from "./permutation";
import type { Noise3 } from "./types";

export class Perlin3 implements Noise3 {
	private readonly perm: number[];

	constructor(seed: number) {
		this.perm = buildPermutationTable(seed);
	}

	sample(x: number, y: number, z: number): number {
		const xi = Math.floor(x) & 255;
		const yi = Math.floor(y) & 255;
		const zi = Math.floor(z) & 255;

		const xf = x - Math.floor(x);
		const yf = y - Math.floor(y);
		const zf = z - Math.floor(z);

		const u = perlinFade(xf);
		const v = perlinFade(yf);
		const w = perlinFade(zf);

		const a = this.perm[xi] + yi;
		const aa = this.perm[a] + zi;
		const ab = this.perm[a + 1] + zi;
		const b = this.perm[xi + 1] + yi;
		const ba = this.perm[b] + zi;
		const bb = this.perm[b + 1] + zi;

		const x1 = lerp(
			grad3(this.perm[aa], xf, yf, zf),
			grad3(this.perm[ba], xf - 1, yf, zf),
			u,
		);
		const x2 = lerp(
			grad3(this.perm[ab], xf, yf - 1, zf),
			grad3(this.perm[bb], xf - 1, yf - 1, zf),
			u,
		);
		const y1 = lerp(x1, x2, v);

		const x3 = lerp(
			grad3(this.perm[aa + 1], xf, yf, zf - 1),
			grad3(this.perm[ba + 1], xf - 1, yf, zf - 1),
			u,
		);
		const x4 = lerp(
			grad3(this.perm[ab + 1], xf, yf - 1, zf - 1),
			grad3(this.perm[bb + 1], xf - 1, yf - 1, zf - 1),
			u,
		);
		const y2 = lerp(x3, x4, v);

		return lerp(y1, y2, w);
	}
}

function grad3(hash: number, x: number, y: number, z: number): number {
	const h = hash & 15;
	const u = h < 8 ? x : y;
	const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
	const first = (h & 1) === 0 ? u : -u;
	const second = (h & 2) === 0 ? v : -v;
	return first + second;
}

import { lerp, perlinFade } from "../math/numeric";
import { buildPermutationTable } from "./permutation";
import type { Noise4 } from "./types";

const GRAD4: ReadonlyArray<[number, number, number, number]> = [
	[0, 1, 1, 1],
	[0, 1, 1, -1],
	[0, 1, -1, 1],
	[0, 1, -1, -1],
	[0, -1, 1, 1],
	[0, -1, 1, -1],
	[0, -1, -1, 1],
	[0, -1, -1, -1],
	[1, 0, 1, 1],
	[1, 0, 1, -1],
	[1, 0, -1, 1],
	[1, 0, -1, -1],
	[-1, 0, 1, 1],
	[-1, 0, 1, -1],
	[-1, 0, -1, 1],
	[-1, 0, -1, -1],
	[1, 1, 0, 1],
	[1, 1, 0, -1],
	[1, -1, 0, 1],
	[1, -1, 0, -1],
	[-1, 1, 0, 1],
	[-1, 1, 0, -1],
	[-1, -1, 0, 1],
	[-1, -1, 0, -1],
	[1, 1, 1, 0],
	[1, 1, -1, 0],
	[1, -1, 1, 0],
	[1, -1, -1, 0],
	[-1, 1, 1, 0],
	[-1, 1, -1, 0],
	[-1, -1, 1, 0],
	[-1, -1, -1, 0],
];

export class Perlin4 implements Noise4 {
	private readonly perm: number[];

	constructor(seed: number) {
		this.perm = buildPermutationTable(seed);
	}

	sample(x: number, y: number, z: number, w: number): number {
		const xi = Math.floor(x) & 255;
		const yi = Math.floor(y) & 255;
		const zi = Math.floor(z) & 255;
		const wi = Math.floor(w) & 255;

		const xf = x - Math.floor(x);
		const yf = y - Math.floor(y);
		const zf = z - Math.floor(z);
		const wf = w - Math.floor(w);

		const u = perlinFade(xf);
		const v = perlinFade(yf);
		const t = perlinFade(zf);
		const s = perlinFade(wf);

		const a = this.perm[xi] + yi;
		const aa = this.perm[a] + zi;
		const ab = this.perm[a + 1] + zi;
		const b = this.perm[xi + 1] + yi;
		const ba = this.perm[b] + zi;
		const bb = this.perm[b + 1] + zi;

		const aaa = this.perm[aa] + wi;
		const aab = this.perm[aa + 1] + wi;
		const aba = this.perm[ab] + wi;
		const abb = this.perm[ab + 1] + wi;
		const baa = this.perm[ba] + wi;
		const bab = this.perm[ba + 1] + wi;
		const bba = this.perm[bb] + wi;
		const bbb = this.perm[bb + 1] + wi;

		const x1 = lerp(
			grad4(this.perm[aaa], xf, yf, zf, wf),
			grad4(this.perm[baa], xf - 1, yf, zf, wf),
			u,
		);
		const x2 = lerp(
			grad4(this.perm[aba], xf, yf - 1, zf, wf),
			grad4(this.perm[bba], xf - 1, yf - 1, zf, wf),
			u,
		);
		const y1 = lerp(x1, x2, v);

		const x3 = lerp(
			grad4(this.perm[aab], xf, yf, zf - 1, wf),
			grad4(this.perm[bab], xf - 1, yf, zf - 1, wf),
			u,
		);
		const x4 = lerp(
			grad4(this.perm[abb], xf, yf - 1, zf - 1, wf),
			grad4(this.perm[bbb], xf - 1, yf - 1, zf - 1, wf),
			u,
		);
		const y2 = lerp(x3, x4, v);
		const z1 = lerp(y1, y2, t);

		const x5 = lerp(
			grad4(this.perm[aaa + 1], xf, yf, zf, wf - 1),
			grad4(this.perm[baa + 1], xf - 1, yf, zf, wf - 1),
			u,
		);
		const x6 = lerp(
			grad4(this.perm[aba + 1], xf, yf - 1, zf, wf - 1),
			grad4(this.perm[bba + 1], xf - 1, yf - 1, zf, wf - 1),
			u,
		);
		const y3 = lerp(x5, x6, v);

		const x7 = lerp(
			grad4(this.perm[aab + 1], xf, yf, zf - 1, wf - 1),
			grad4(this.perm[bab + 1], xf - 1, yf, zf - 1, wf - 1),
			u,
		);
		const x8 = lerp(
			grad4(this.perm[abb + 1], xf, yf - 1, zf - 1, wf - 1),
			grad4(this.perm[bbb + 1], xf - 1, yf - 1, zf - 1, wf - 1),
			u,
		);
		const y4 = lerp(x7, x8, v);
		const z2 = lerp(y3, y4, t);

		return lerp(z1, z2, s);
	}
}

function grad4(
	hash: number,
	x: number,
	y: number,
	z: number,
	w: number,
): number {
	const g = GRAD4[hash & 31];
	return g[0] * x + g[1] * y + g[2] * z + g[3] * w;
}

import type { Domain2, Domain3, Potential2, Potential3 } from "../core/types";

export interface Grid2SampleOptions {
	domain: Domain2;
	resolution: { x: number; y: number };
	time: number;
	sampler: Potential2;
}

export interface Grid3SampleOptions {
	domain: Domain3;
	resolution: { x: number; y: number; z: number };
	time: number;
	sampler: Potential3;
}

export function sampleGrid2(options: Grid2SampleOptions): number[] {
	const xs = axisSamples(
		options.domain.min.x,
		options.domain.max.x,
		options.resolution.x,
	);
	const ys = axisSamples(
		options.domain.min.y,
		options.domain.max.y,
		options.resolution.y,
	);
	const result: number[] = [];
	for (const y of ys) {
		for (const x of xs) {
			result.push(options.sampler({ x, y }, options.time));
		}
	}
	return result;
}

export function sampleGrid3(options: Grid3SampleOptions): number[] {
	const xs = axisSamples(
		options.domain.min.x,
		options.domain.max.x,
		options.resolution.x,
	);
	const ys = axisSamples(
		options.domain.min.y,
		options.domain.max.y,
		options.resolution.y,
	);
	const zs = axisSamples(
		options.domain.min.z,
		options.domain.max.z,
		options.resolution.z,
	);
	const result: number[] = [];
	for (const z of zs) {
		for (const y of ys) {
			for (const x of xs) {
				const v = options.sampler({ x, y, z }, options.time);
				result.push(v.x, v.y, v.z);
			}
		}
	}
	return result;
}

export function compareSamples(a: number[], b: number[]): boolean {
	if (a.length !== b.length) {
		return false;
	}
	for (let i = 0; i < a.length; i += 1) {
		if (!Object.is(a[i], b[i])) {
			return false;
		}
	}
	return true;
}

export function hashSamples(samples: number[]): string {
	let hash = 0x811c9dc5;
	const buffer = new ArrayBuffer(8);
	const view = new DataView(buffer);

	for (const value of samples) {
		view.setFloat64(0, value, true);
		for (let i = 0; i < 8; i += 1) {
			hash ^= view.getUint8(i);
			hash = (hash * 0x01000193) >>> 0;
		}
	}

	return hash.toString(16).padStart(8, "0");
}

function axisSamples(min: number, max: number, count: number): number[] {
	if (count <= 0) {
		return [];
	}
	if (count === 1) {
		return [min];
	}
	const step = (max - min) / (count - 1);
	return Array.from({ length: count }, (_, i) => min + step * i);
}

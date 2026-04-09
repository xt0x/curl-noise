import { describe, expect, it } from "vitest";
import type {
	Domain2,
	Domain3,
	Potential2,
	Potential3,
} from "../../src/core/types";
import {
	compareSamples,
	hashSamples,
	sampleGrid2,
	sampleGrid3,
} from "../../src/diagnostics/determinism";

describe("determinism", () => {
	it("samples a 2D grid in row-major order", () => {
		const domain: Domain2 = { min: { x: 0, y: 0 }, max: { x: 1, y: 1 } };
		const sampler: Potential2 = (p, t) => p.x + p.y + t;
		const samples = sampleGrid2({
			domain,
			resolution: { x: 2, y: 2 },
			time: 1,
			sampler,
		});
		expect(samples).toEqual([1, 2, 2, 3]);
	});

	it("samples a 3D grid and flattens vectors", () => {
		const domain: Domain3 = {
			min: { x: 0, y: 0, z: 0 },
			max: { x: 1, y: 1, z: 1 },
		};
		const sampler: Potential3 = (p) => ({ x: p.x, y: p.y, z: p.z });
		const samples = sampleGrid3({
			domain,
			resolution: { x: 2, y: 1, z: 1 },
			time: 0,
			sampler,
		});
		expect(samples).toEqual([0, 0, 0, 1, 0, 0]);
	});

	it("hashes samples deterministically", () => {
		expect(hashSamples([1, 2, 3])).toBe("ceeba1d4");
		expect(hashSamples([1, 2, 4])).not.toBe("ceeba1d4");
	});

	it("compares sample arrays exactly", () => {
		expect(compareSamples([1, 2, 3], [1, 2, 3])).toBe(true);
		expect(compareSamples([1, 2, 3], [1, 2, 4])).toBe(false);
	});
});

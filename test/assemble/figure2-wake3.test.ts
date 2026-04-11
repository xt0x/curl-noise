import { describe, expect, it } from "vitest";
import { figure2WakePotential3 } from "../../src/assemble/figure2-wake3";
import { ramp } from "../../src/boundary/ramp";
import type { Noise4 } from "../../src/noise/types";

const noise: Noise4 = {
	sample: () => 1,
};

const sdf = {
	distance: () => 10,
	gradient: () => ({ x: 0, y: 0, z: 1 }),
};

describe("figure2WakePotential3", () => {
	it("composes turbulence and laminar potentials", () => {
		const potential = figure2WakePotential3({
			noise,
			sdf,
			octaves: [
				{ amplitude: 2, lengthScale: 4 },
				{ amplitude: 1, lengthScale: 2 },
			],
			laminar: () => ({ x: 1, y: 0, z: -1 }),
			dL: 1,
			wakeMask: {
				origin: { x: 0, y: 0, z: 0 },
				direction: { x: 1, y: 0, z: 0 },
				length: 2,
				radius: 1,
				tail: 1,
			},
		});

		const result = potential({ x: 1, y: 0, z: 0 }, 0);
		expect(result).toEqual({ x: 2.5, y: 1.5, z: 0.5 });
	});

	it("constrains each octave before summing", () => {
		const distance = 0.5;
		const potential = figure2WakePotential3({
			noise,
			sdf: {
				distance: () => distance,
				gradient: () => ({ x: 1, y: 0, z: 0 }),
			},
			octaves: [
				{ amplitude: 2, lengthScale: 1 },
				{ amplitude: 1, lengthScale: 2 },
			],
			laminar: () => ({ x: 0, y: 0, z: 0 }),
			dL: 1,
			wakeMask: {
				origin: { x: 0, y: 0, z: 0 },
				direction: { x: 1, y: 0, z: 0 },
				length: 2,
				radius: 1,
				tail: 1,
			},
		});

		const alpha1 = Math.abs(ramp(distance / 1));
		const alpha2 = Math.abs(ramp(distance / 2));
		const result = potential({ x: 2, y: 0, z: 0 }, 0);

		expect(result.x).toBeCloseTo(3, 6);
		expect(result.y).toBeCloseTo(2 * alpha1 + 1 * alpha2, 6);
		expect(result.z).toBeCloseTo(2 * alpha1 + 1 * alpha2, 6);
	});
});

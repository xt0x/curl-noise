import { describe, expect, it } from "vitest";
import { Perlin4 } from "../../src/noise/perlin4";

describe("Perlin4", () => {
	it("returns 0 at integer lattice points", () => {
		const perlin = new Perlin4(1);
		expect(perlin.sample(0, 0, 0, 0)).toBe(0);
		expect(perlin.sample(2, 5, -3, 4)).toBe(0);
	});

	it("is deterministic for a seed", () => {
		const perlin = new Perlin4(1);
		const value = perlin.sample(0.1, 0.2, 0.3, 0.4);
		expect(value).toBeCloseTo(-0.04529043290858714, 12);
	});

	it("differs across seeds", () => {
		const a = new Perlin4(1).sample(0.1, 0.2, 0.3, 0.4);
		const b = new Perlin4(2).sample(0.1, 0.2, 0.3, 0.4);
		expect(a).not.toBe(b);
	});
});

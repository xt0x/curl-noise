import { describe, expect, it } from "vitest";
import { Perlin3 } from "../../src/noise/perlin3";

describe("Perlin3", () => {
	it("returns 0 at integer lattice points", () => {
		const perlin = new Perlin3(1);
		expect(perlin.sample(0, 0, 0)).toBe(0);
		expect(perlin.sample(2, 5, -3)).toBe(0);
	});

	it("is deterministic for a seed", () => {
		const perlin = new Perlin3(1);
		const value = perlin.sample(0.1, 0.2, 0.3);
		expect(value).toBeCloseTo(0.3427858898123776, 12);
	});

	it("differs across seeds", () => {
		const a = new Perlin3(1).sample(0.1, 0.2, 0.3);
		const b = new Perlin3(2).sample(0.1, 0.2, 0.3);
		expect(a).not.toBe(b);
	});
});

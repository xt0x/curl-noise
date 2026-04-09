import { describe, expect, it } from "vitest";
import { Xorshift32 } from "../../src/noise/xorshift32";

describe("Xorshift32", () => {
	it("produces a deterministic sequence", () => {
		const rng = new Xorshift32(1);
		expect(rng.nextUint32()).toBe(270369);
		expect(rng.nextUint32()).toBe(67634689);
		expect(rng.nextUint32()).toBe(2647435461);
	});

	it("produces floats in [0,1)", () => {
		const rng = new Xorshift32(1);
		const value = rng.nextFloat();
		expect(value).toBeGreaterThanOrEqual(0);
		expect(value).toBeLessThan(1);
		expect(value).toBeCloseTo(0.00006295018829405308, 15);
	});
});

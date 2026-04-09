import { describe, expect, it } from "vitest";
import { clamp, clamp01, lerp, perlinFade } from "../../src/math/numeric";

describe("numeric", () => {
	it("clamps values", () => {
		expect(clamp(5, 0, 3)).toBe(3);
		expect(clamp(-1, 0, 3)).toBe(0);
		expect(clamp(2, 0, 3)).toBe(2);
	});

	it("clamps to [0,1]", () => {
		expect(clamp01(-0.1)).toBe(0);
		expect(clamp01(1.2)).toBe(1);
		expect(clamp01(0.4)).toBe(0.4);
	});

	it("lerps", () => {
		expect(lerp(0, 10, 0.5)).toBe(5);
	});

	it("perlin fade matches endpoints", () => {
		expect(perlinFade(0)).toBe(0);
		expect(perlinFade(1)).toBe(1);
		expect(perlinFade(0.5)).toBeCloseTo(0.5, 12);
	});
});

import { describe, expect, it } from "vitest";
import {
	specFixedPoints,
	verifySpecFixedPoints,
} from "../../src/diagnostics/spec-fixed";

describe("specFixedPoints", () => {
	it("exposes the diff step scale", () => {
		const fixed = specFixedPoints();
		expect(fixed.diffStepScale).toBe(1e-4);
	});

	it("exposes the Perlin 4D offsets", () => {
		const fixed = specFixedPoints();
		expect(fixed.perlin4Offsets).toEqual([
			{ x: 0, y: 0, z: 0, w: 0 },
			{ x: 37, y: 61, z: 17, w: 29 },
			{ x: 113, y: 19, z: 73, w: 47 },
		]);
	});
});

describe("verifySpecFixedPoints", () => {
	it("returns only passing checks for the current implementation", () => {
		const results = verifySpecFixedPoints();
		expect(results.length).toBeGreaterThan(0);
		for (const result of results) {
			expect(result.ok).toBe(true);
		}
	});

	it("includes required check ids", () => {
		const ids = verifySpecFixedPoints().map((check) => check.id);
		expect(ids).toEqual(
			expect.arrayContaining([
				"diff-step-scale",
				"perlin4-offsets",
				"ramp-samples",
				"diff-step-domain2",
				"diff-step-domain3",
			]),
		);
	});
});

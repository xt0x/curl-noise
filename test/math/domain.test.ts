import { describe, expect, it } from "vitest";
import {
	defaultDiffStep2,
	defaultDiffStep3,
	domainExtent2,
	domainExtent3,
} from "../../src/math/domain";

describe("domainExtent2", () => {
	it("returns the max side length", () => {
		const extent = domainExtent2({
			min: { x: 0, y: -1 },
			max: { x: 10, y: 3 },
		});
		expect(extent).toBe(10);
	});
});

describe("domainExtent3", () => {
	it("returns the max side length", () => {
		const extent = domainExtent3({
			min: { x: -2, y: 1, z: 0 },
			max: { x: 1, y: 4, z: 5 },
		});
		expect(extent).toBe(5);
	});
});

describe("defaultDiffStep2", () => {
	it("uses 1e-4 * D", () => {
		const h = defaultDiffStep2({
			min: { x: 0, y: -1 },
			max: { x: 10, y: 3 },
		});
		expect(h).toBeCloseTo(0.001, 12);
	});
});

describe("defaultDiffStep3", () => {
	it("uses 1e-4 * D", () => {
		const h = defaultDiffStep3({
			min: { x: 0, y: 0, z: 0 },
			max: { x: 1, y: 2, z: 5 },
		});
		expect(h).toBeCloseTo(0.0005, 12);
	});
});

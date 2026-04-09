import { describe, expect, it } from "vitest";
import type { Potential3, Vec3 } from "../../src/core/types";
import { derivatives3 } from "../../src/field/derivatives3";

describe("derivatives3", () => {
	it("computes central differences for vector potential", () => {
		const psi: Potential3 = (p: Vec3) => ({
			x: p.x * p.x,
			y: p.y * p.y,
			z: p.z * p.z,
		});
		const h = 1e-3;
		const result = derivatives3(psi, { x: 2, y: -3, z: 4 }, 0, h);
		expect(result.d1dx).toBeCloseTo(4, 6);
		expect(result.d2dy).toBeCloseTo(-6, 6);
		expect(result.d3dz).toBeCloseTo(8, 6);
	});
});

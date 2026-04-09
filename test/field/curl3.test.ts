import { describe, expect, it } from "vitest";
import type { Potential3, Vec3 } from "../../src/core/types";
import { curl3 } from "../../src/field/curl3";

describe("curl3", () => {
	it("matches the analytic curl for psi = (0, 0, x^2 + y^2)", () => {
		const psi: Potential3 = (p: Vec3) => ({
			x: 0,
			y: 0,
			z: p.x * p.x + p.y * p.y,
		});
		const h = 1e-4;
		const v = curl3(psi, { x: 1, y: 2, z: 0 }, 0, h);
		expect(v.x).toBeCloseTo(4, 6);
		expect(v.y).toBeCloseTo(-2, 6);
		expect(v.z).toBeCloseTo(0, 6);
	});
});

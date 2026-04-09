import { describe, expect, it } from "vitest";
import type { Potential2, Vec2 } from "../../src/core/types";
import { curl2 } from "../../src/field/curl2";

describe("curl2", () => {
	it("matches the analytic curl for psi = x^2 + y^2", () => {
		const psi: Potential2 = (p: Vec2) => p.x * p.x + p.y * p.y;
		const h = 1e-4;
		const v = curl2(psi, { x: 1, y: 2 }, 0, h);
		expect(v.x).toBeCloseTo(4, 6);
		expect(v.y).toBeCloseTo(-2, 6);
	});
});

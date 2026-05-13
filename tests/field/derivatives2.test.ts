import { describe, expect, it } from "vitest";
import type { Potential2, Vec2 } from "../../src/core/types";
import { derivatives2 } from "../../src/field/derivatives2";

describe("derivatives2", () => {
	it("computes central differences for scalar potential", () => {
		const psi: Potential2 = (p: Vec2) => p.x * p.x + p.y * p.y;
		const h = 1e-3;
		const result = derivatives2(psi, { x: 2, y: -3 }, 0, h);
		expect(result.dx).toBeCloseTo(4, 6);
		expect(result.dy).toBeCloseTo(-6, 6);
	});
});

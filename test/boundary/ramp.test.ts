import { describe, expect, it } from "vitest";
import { ramp } from "../../src/boundary/ramp";

describe("ramp", () => {
	it("returns -1 when r <= -1", () => {
		expect(ramp(-2)).toBe(-1);
		expect(ramp(-1)).toBe(-1);
	});

	it("returns 1 when r >= 1", () => {
		expect(ramp(2)).toBe(1);
		expect(ramp(1)).toBe(1);
	});

	it("returns 0 when r = 0", () => {
		expect(ramp(0)).toBe(0);
	});

	it("matches the polynomial in the interior", () => {
		const r = 0.5;
		const expected = (15 / 8) * r - (10 / 8) * r ** 3 + (3 / 8) * r ** 5;
		expect(ramp(r)).toBeCloseTo(expected, 12);
	});

	it("is odd: ramp(-r) = -ramp(r)", () => {
		const r = 0.37;
		expect(ramp(-r)).toBeCloseTo(-ramp(r), 12);
	});
});

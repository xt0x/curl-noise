import { describe, expect, it } from "vitest";
import {
	add2,
	distance2,
	dot2,
	length2,
	normalize2,
	scale2,
	sub2,
	vec2,
} from "../../src/math/vec2";

describe("vec2", () => {
	it("creates a vec2", () => {
		expect(vec2(1, 2)).toEqual({ x: 1, y: 2 });
	});

	it("adds and subtracts", () => {
		const a = vec2(1, 2);
		const b = vec2(3, -1);
		expect(add2(a, b)).toEqual({ x: 4, y: 1 });
		expect(sub2(a, b)).toEqual({ x: -2, y: 3 });
	});

	it("scales", () => {
		expect(scale2(vec2(2, -3), 0.5)).toEqual({ x: 1, y: -1.5 });
	});

	it("dot and length", () => {
		const a = vec2(3, 4);
		expect(dot2(a, a)).toBe(25);
		expect(length2(a)).toBe(5);
	});

	it("distance", () => {
		expect(distance2(vec2(1, 2), vec2(4, 6))).toBe(5);
	});

	it("normalize", () => {
		const n = normalize2(vec2(3, 4));
		expect(n.x).toBeCloseTo(0.6, 12);
		expect(n.y).toBeCloseTo(0.8, 12);
	});
});

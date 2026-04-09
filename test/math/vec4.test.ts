import { describe, expect, it } from "vitest";
import {
	add4,
	dot4,
	length4,
	normalize4,
	scale4,
	sub4,
	vec4,
} from "../../src/math/vec4";

describe("vec4", () => {
	it("creates a vec4", () => {
		expect(vec4(1, 2, 3, 4)).toEqual({ x: 1, y: 2, z: 3, w: 4 });
	});

	it("adds and subtracts", () => {
		const a = vec4(1, 2, 3, 4);
		const b = vec4(3, -1, 2, 0);
		expect(add4(a, b)).toEqual({ x: 4, y: 1, z: 5, w: 4 });
		expect(sub4(a, b)).toEqual({ x: -2, y: 3, z: 1, w: 4 });
	});

	it("scales", () => {
		expect(scale4(vec4(2, -3, 4, 1), 0.5)).toEqual({
			x: 1,
			y: -1.5,
			z: 2,
			w: 0.5,
		});
	});

	it("dot and length", () => {
		const a = vec4(1, 2, 3, 4);
		expect(dot4(a, a)).toBe(30);
		expect(length4(a)).toBeCloseTo(Math.sqrt(30), 12);
	});

	it("normalize", () => {
		const n = normalize4(vec4(2, 0, 0, 0));
		expect(n).toEqual({ x: 1, y: 0, z: 0, w: 0 });
	});
});

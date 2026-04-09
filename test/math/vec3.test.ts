import { describe, expect, it } from "vitest";
import {
	add3,
	cross3,
	distance3,
	dot3,
	length3,
	normalize3,
	scale3,
	sub3,
	vec3,
} from "../../src/math/vec3";

describe("vec3", () => {
	it("creates a vec3", () => {
		expect(vec3(1, 2, 3)).toEqual({ x: 1, y: 2, z: 3 });
	});

	it("adds and subtracts", () => {
		const a = vec3(1, 2, 3);
		const b = vec3(3, -1, 2);
		expect(add3(a, b)).toEqual({ x: 4, y: 1, z: 5 });
		expect(sub3(a, b)).toEqual({ x: -2, y: 3, z: 1 });
	});

	it("scales", () => {
		expect(scale3(vec3(2, -3, 4), 0.5)).toEqual({ x: 1, y: -1.5, z: 2 });
	});

	it("dot and length", () => {
		const a = vec3(3, 4, 12);
		expect(dot3(a, a)).toBe(169);
		expect(length3(a)).toBe(13);
	});

	it("distance", () => {
		expect(distance3(vec3(1, 2, 3), vec3(4, 6, 3))).toBe(5);
	});

	it("normalize", () => {
		const n = normalize3(vec3(3, 4, 0));
		expect(n.x).toBeCloseTo(0.6, 12);
		expect(n.y).toBeCloseTo(0.8, 12);
		expect(n.z).toBeCloseTo(0, 12);
	});

	it("cross product", () => {
		const a = vec3(1, 0, 0);
		const b = vec3(0, 1, 0);
		expect(cross3(a, b)).toEqual({ x: 0, y: 0, z: 1 });
	});
});

import { describe, expect, it } from "vitest";
import { obj3 } from "../../src/render/obj3";

const points = [
	{ x: 1, y: 2, z: 3 },
	{ x: -1, y: 0, z: 0.5 },
];

describe("obj3", () => {
	it("renders OBJ vertices", () => {
		const output = obj3(points);
		const lines = output.trim().split("\n");
		expect(lines[0]).toBe("v 1 2 3");
		expect(lines[1]).toBe("v -1 0 0.5");
	});
});

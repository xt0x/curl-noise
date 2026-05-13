import { describe, expect, it } from "vitest";
import { svg2 } from "../../src/render/svg2";

const points = [
	{ x: 0, y: 0 },
	{ x: 2, y: 4 },
];

describe("svg2", () => {
	it("renders an SVG with circles", () => {
		const output = svg2(points, { width: 10, height: 10, pointRadius: 1 });
		expect(output).toContain('<svg xmlns="http://www.w3.org/2000/svg"');
		expect(output).toContain('width="10"');
		expect(output).toContain('height="10"');
		expect(output).toContain('<circle cx="0" cy="0" r="1"');
		expect(output).toContain('<circle cx="2" cy="4" r="1"');
	});

	it("uses defaults when options are omitted", () => {
		const output = svg2(points);
		expect(output).toContain('r="1"');
	});
});

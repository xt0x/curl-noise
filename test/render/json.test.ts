import { describe, expect, it } from "vitest";
import { jsonRender } from "../../src/render/json";

describe("jsonRender", () => {
	it("renders compact JSON by default", () => {
		const output = jsonRender({ a: 1, b: true });
		expect(output).toBe('{"a":1,"b":true}');
	});

	it("renders pretty JSON when requested", () => {
		const output = jsonRender({ a: 1 }, { pretty: true, space: 2 });
		expect(output).toBe('{\n  "a": 1\n}');
	});
});

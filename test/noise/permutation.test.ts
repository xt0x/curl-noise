import { describe, expect, it } from "vitest";
import { buildPermutationTable } from "../../src/noise/permutation";

describe("buildPermutationTable", () => {
	it("builds a 512-length table with duplicated halves", () => {
		const table = buildPermutationTable(1);
		expect(table).toHaveLength(512);
		expect(table.slice(0, 256)).toEqual(table.slice(256));
	});

	it("contains a full permutation of 0..255", () => {
		const table = buildPermutationTable(1);
		const first = table
			.slice(0, 256)
			.slice()
			.sort((a, b) => a - b);
		expect(first[0]).toBe(0);
		expect(first[255]).toBe(255);
		for (let i = 0; i < 256; i += 1) {
			expect(first[i]).toBe(i);
		}
	});

	it("is deterministic for a seed", () => {
		const table = buildPermutationTable(1);
		expect(table.slice(0, 10)).toEqual([
			150, 158, 12, 60, 107, 149, 223, 53, 189, 106,
		]);
		expect(table.slice(250, 260)).toEqual([
			153, 17, 18, 65, 19, 33, 150, 158, 12, 60,
		]);
	});
});

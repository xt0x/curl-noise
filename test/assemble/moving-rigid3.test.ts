import { describe, expect, it } from "vitest";
import { movingRigidPotential3 } from "../../src/assemble/moving-rigid3";
import type { Potential3 } from "../../src/core/types";

const zeroSdf = {
	distance: () => 0,
	gradient: () => ({ x: 0, y: 0, z: 1 }),
};

describe("movingRigidPotential3", () => {
	it("constrains base then adds blended rigid potential", () => {
		const base: Potential3 = () => ({ x: 1, y: 2, z: 3 });
		const rigid: Potential3 = () => ({ x: 0.5, y: 0, z: 0 });
		const blend = () => 0.5;

		const potential = movingRigidPotential3({
			base,
			rigid,
			blend,
			sdf: zeroSdf,
			d0: 1,
		});

		const result = potential({ x: 0, y: 0, z: 0 }, 0);
		// base constrained at boundary -> normal component only => {0,0,3}
		expect(result).toEqual({ x: 0.25, y: 0, z: 3 });
	});
});

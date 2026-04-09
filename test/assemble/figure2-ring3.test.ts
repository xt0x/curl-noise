import { describe, expect, it } from "vitest";
import { figure2RingPotential3 } from "../../src/assemble/figure2-ring3";
import type { Noise4 } from "../../src/noise/types";

const noise: Noise4 = {
  sample: () => 1,
};

const sdf = {
  distance: () => 10,
  gradient: () => ({ x: 0, y: 0, z: 1 }),
};

describe("figure2RingPotential3", () => {
  it("composes turbulence and ring potentials", () => {
    const potential = figure2RingPotential3({
      noise,
      sdf,
      octaves: [
        { amplitude: 1, lengthScale: 2 },
      ],
      ringPotential: () => ({ x: 0, y: 2, z: 0 }),
      dL: 1,
      wakeMask: {
        origin: { x: 0, y: 0, z: 0 },
        direction: { x: 1, y: 0, z: 0 },
        length: 2,
        radius: 1,
        tail: 1,
      },
    });

    const result = potential({ x: 1, y: 0, z: 0 }, 0);
    // A=0.5, turbulence = (1,1,1)
    expect(result).toEqual({ x: 0.5, y: 2.5, z: 0.5 });
  });
});

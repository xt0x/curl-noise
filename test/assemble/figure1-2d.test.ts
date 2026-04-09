import { describe, expect, it } from "vitest";
import { figure1Potential2 } from "../../src/assemble/figure1-2d";
import type { Noise3 } from "../../src/noise/types";

const noise: Noise3 = {
  sample: (x, y, z) => x + y + z,
};

const sdf = {
  distance: () => 2,
};

describe("figure1Potential2", () => {
  it("matches the spec structure", () => {
    const potential = figure1Potential2({
      sdf,
      noise,
      d0: 2,
      controlCenter: { x: 0, y: 0 },
      controlRadius: 2,
      timeScale: 1,
    });

    const value = potential({ x: 1, y: 0 }, 1);
    const s = 0.5;
    const a = 6 * s ** 5 - 15 * s ** 4 + 10 * s ** 3;
    const n = 1 / 2 + 0 + 1;
    expect(value).toBeCloseTo(a * n, 12);
  });
});

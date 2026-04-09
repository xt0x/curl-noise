import { describe, expect, it } from "vitest";
import { divergence3 } from "../../src/diagnostics/divergence3";
import type { VectorField3 } from "../../src/core/types";

describe("divergence3", () => {
  it("approximates divergence with central differences", () => {
    const field: VectorField3 = (p) => ({ x: p.x, y: 2 * p.y, z: -3 * p.z });
    const value = divergence3(field, { x: 1, y: -2, z: 3 }, 0, 1e-4);
    expect(value).toBeCloseTo(0, 6);
  });
});

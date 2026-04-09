import { describe, expect, it } from "vitest";
import { boundaryNormal2 } from "../../src/diagnostics/boundary-normal2";
import type { SignedDistance2, VectorField2 } from "../../src/core/types";

describe("boundaryNormal2", () => {
  const sdf: SignedDistance2 = {
    distance: (p) => p.x,
  };

  it("returns near-zero for tangential flow", () => {
    const field: VectorField2 = () => ({ x: 0, y: 2 });
    const value = boundaryNormal2(field, sdf, { x: 0, y: 1 }, 0, 1e-4);
    expect(value).toBeCloseTo(0, 6);
  });

  it("returns the normal component for normal flow", () => {
    const field: VectorField2 = () => ({ x: -3, y: 0 });
    const value = boundaryNormal2(field, sdf, { x: 0, y: 0 }, 0, 1e-4);
    expect(value).toBeCloseTo(-3, 6);
  });
});

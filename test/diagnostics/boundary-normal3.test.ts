import { describe, expect, it } from "vitest";
import { boundaryNormal3 } from "../../src/diagnostics/boundary-normal3";
import type { SignedDistance3, VectorField3 } from "../../src/core/types";

describe("boundaryNormal3", () => {
  const sdf: SignedDistance3 = {
    distance: (p) => p.x,
    gradient: () => ({ x: 1, y: 0, z: 0 }),
  };

  it("returns near-zero for tangential flow", () => {
    const field: VectorField3 = () => ({ x: 0, y: 1, z: 0 });
    const value = boundaryNormal3(field, sdf, { x: 0, y: 2, z: 3 }, 0);
    expect(value).toBeCloseTo(0, 6);
  });

  it("returns the normal component for normal flow", () => {
    const field: VectorField3 = () => ({ x: 2, y: 0, z: 0 });
    const value = boundaryNormal3(field, sdf, { x: 0, y: 0, z: 0 }, 0);
    expect(value).toBeCloseTo(2, 6);
  });
});

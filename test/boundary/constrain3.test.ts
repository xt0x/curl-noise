import { describe, expect, it } from "vitest";
import type { Potential3, SignedDistance3, Vec3 } from "../../src/core/types";
import { constrainPotential3 } from "../../src/boundary/constrain3";
import { ramp } from "../../src/boundary/ramp";

describe("constrainPotential3", () => {
  const psi: Potential3 = () => ({ x: 1, y: 2, z: 3 });
  const normalSdf: SignedDistance3 = {
    distance: () => 0,
    gradient: () => ({ x: 0, y: 0, z: 1 }),
  };

  it("returns the original potential far from the boundary", () => {
    const sdf: SignedDistance3 = {
      distance: () => 2,
      gradient: () => ({ x: 0, y: 0, z: 1 }),
    };
    const constrained = constrainPotential3(psi, sdf, undefined, 1);
    expect(constrained({ x: 0, y: 0, z: 0 }, 0)).toEqual({ x: 1, y: 2, z: 3 });
  });

  it("keeps only the normal component at the boundary", () => {
    const constrained = constrainPotential3(psi, normalSdf, undefined, 1);
    expect(constrained({ x: 0, y: 0, z: 0 }, 0)).toEqual({ x: 0, y: 0, z: 3 });
  });

  it("falls back to ramp scaling in sharp regions", () => {
    const sharp = {
      distanceToSharpFeature: () => 0.25,
    };
    const sdf: SignedDistance3 = {
      distance: () => 0.5,
      gradient: () => ({ x: 1, y: 0, z: 0 }),
    };
    const d0 = 1;
    const constrained = constrainPotential3(psi, sdf, sharp, d0);
    const expectedScale = ramp(0.5 / d0);
    const result = constrained({ x: 0, y: 0, z: 0 }, 0);
    expect(result.x).toBeCloseTo(expectedScale * 1, 12);
    expect(result.y).toBeCloseTo(expectedScale * 2, 12);
    expect(result.z).toBeCloseTo(expectedScale * 3, 12);
  });
});

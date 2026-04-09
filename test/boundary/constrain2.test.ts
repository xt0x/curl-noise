import { describe, expect, it } from "vitest";
import type { Potential2, SignedDistance2, Vec2 } from "../../src/core/types";
import { constrainPotential2 } from "../../src/boundary/constrain2";
import { ramp } from "../../src/boundary/ramp";

describe("constrainPotential2", () => {
  const psi: Potential2 = () => 2;

  it("scales the potential by ramp(d/d0)", () => {
    const sdf: SignedDistance2 = {
      distance: () => 0.5,
    };
    const d0 = 1;
    const constrained = constrainPotential2(psi, sdf, d0);
    const expected = ramp(0.5 / d0) * 2;
    expect(constrained({ x: 0, y: 0 }, 0)).toBeCloseTo(expected, 12);
  });

  it("returns the original potential far from the boundary", () => {
    const sdf: SignedDistance2 = {
      distance: () => 2,
    };
    const constrained = constrainPotential2(psi, sdf, 1);
    expect(constrained({ x: 0, y: 0 }, 0)).toBe(2);
  });

  it("produces negative values inside the boundary", () => {
    const sdf: SignedDistance2 = {
      distance: () => -0.5,
    };
    const constrained = constrainPotential2(psi, sdf, 1);
    const expected = ramp(-0.5) * 2;
    expect(constrained({ x: 0, y: 0 }, 0)).toBeCloseTo(expected, 12);
  });
});

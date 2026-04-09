import { describe, expect, it } from "vitest";
import { uniformPotential2 } from "../../src/primitives/uniform2";
import { curl2 } from "../../src/field/curl2";

describe("uniformPotential2", () => {
  it("matches the spec formula", () => {
    const psi = uniformPotential2({ x: 2, y: -1 });
    expect(psi({ x: 3, y: 4 }, 0)).toBe(11);
  });

  it("produces the intended uniform velocity via curl", () => {
    const velocity = { x: -0.5, y: 1.25 };
    const psi = uniformPotential2(velocity);
    const v = curl2(psi, { x: 1, y: -2 }, 0, 1e-4);
    expect(v.x).toBeCloseTo(velocity.x, 6);
    expect(v.y).toBeCloseTo(velocity.y, 6);
  });
});

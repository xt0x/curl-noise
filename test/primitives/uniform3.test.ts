import { describe, expect, it } from "vitest";
import { uniformPotential3 } from "../../src/primitives/uniform3";
import { curl3 } from "../../src/field/curl3";

const H = 1e-5;

describe("uniformPotential3", () => {
  it("matches the spec formula", () => {
    const psi = uniformPotential3({ x: 1, y: 2, z: 3 });
    const p = { x: 4, y: -2, z: 1 };
    expect(psi(p, 0)).toEqual({ x: 4, y: 5.5, z: -5 });
  });

  it("produces the intended uniform velocity via curl", () => {
    const velocity = { x: 0.5, y: -1, z: 2 };
    const psi = uniformPotential3(velocity);
    const v = curl3(psi, { x: 0.2, y: -0.4, z: 0.6 }, 0, H);
    expect(v.x).toBeCloseTo(velocity.x, 4);
    expect(v.y).toBeCloseTo(velocity.y, 4);
    expect(v.z).toBeCloseTo(velocity.z, 4);
  });
});

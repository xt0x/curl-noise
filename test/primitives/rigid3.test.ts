import { describe, expect, it } from "vitest";
import { rigidPotential3 } from "../../src/primitives/rigid3";

function almostEqual(a: number, b: number, eps = 1e-12): boolean {
  return Math.abs(a - b) <= eps;
}

describe("rigidPotential3", () => {
  it("matches the spec formula", () => {
    const v = { x: 1, y: 0, z: 0 };
    const omega = { x: 0, y: 0, z: 2 };
    const center = { x: 0, y: 0, z: 0 };
    const radius = 2;

    const psi = rigidPotential3(v, omega, center, radius);
    const p = { x: 1, y: 2, z: 3 };
    const result = psi(p, 0);

    // V x (x - x0)
    const cross = { x: 0, y: -3, z: 2 };
    const factor = (radius * radius - (1 * 1 + 2 * 2 + 3 * 3)) / 2;
    const expected = {
      x: cross.x + factor * omega.x,
      y: cross.y + factor * omega.y,
      z: cross.z + factor * omega.z,
    };

    expect(almostEqual(result.x, expected.x)).toBe(true);
    expect(almostEqual(result.y, expected.y)).toBe(true);
    expect(almostEqual(result.z, expected.z)).toBe(true);
  });
});

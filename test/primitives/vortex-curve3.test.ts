import { describe, expect, it } from "vitest";
import { vortexCurvePotential3 } from "../../src/primitives/vortex-curve3";

describe("vortexCurvePotential3", () => {
  const closest = (p: { x: number; y: number; z: number }) => ({
    point: { x: p.x, y: 0, z: 0 },
    tangent: { x: 1, y: 0, z: 0 },
  });

  it("matches the spec formula with a constant falloff", () => {
    const radius = 2;
    const psi = vortexCurvePotential3(radius, closest, () => 1);

    const result = psi({ x: 0, y: 1, z: 0 }, 0);
    expect(result).toEqual({ x: 1.5, y: 0, z: 0 });
  });

  it("applies the provided falloff function", () => {
    const radius = 2;
    const falloff = (r: number) => r;
    const psi = vortexCurvePotential3(radius, closest, falloff);

    const result = psi({ x: 0, y: 1, z: 0 }, 0);
    expect(result).toEqual({ x: 0.75, y: 0, z: 0 });
  });
});

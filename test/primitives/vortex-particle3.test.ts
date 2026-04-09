import { describe, expect, it } from "vitest";
import { vortexParticlePotential3 } from "../../src/primitives/vortex-particle3";

describe("vortexParticlePotential3", () => {
  it("matches the spec formula with a constant falloff", () => {
    const center = { x: 0, y: 0, z: 0 };
    const radius = 2;
    const omega = { x: 0, y: 0, z: 1 };
    const psi = vortexParticlePotential3(center, radius, omega, () => 1);

    const result = psi({ x: 1, y: 0, z: 0 }, 0);
    expect(result).toEqual({ x: 0, y: 0, z: 1.5 });
  });

  it("applies the provided falloff function", () => {
    const center = { x: 0, y: 0, z: 0 };
    const radius = 2;
    const omega = { x: 1, y: 0, z: 0 };
    const falloff = (r: number) => r;
    const psi = vortexParticlePotential3(center, radius, omega, falloff);

    const result = psi({ x: 0, y: 1, z: 0 }, 0);
    // normalized r = 0.5, factor=(4-1)/2=1.5, falloff=0.5
    expect(result).toEqual({ x: 0.75, y: 0, z: 0 });
  });
});

import { describe, expect, it } from "vitest";
import { advectParticles3 } from "../../src/advection/particles3";

const field = () => ({ x: -1, y: 0, z: 2 });

describe("advectParticles3", () => {
  it("advects particles with rk2 by default", () => {
    const result = advectParticles3({
      particles: [{ x: 1, y: 2, z: 3 }],
      field,
      time: 0,
      dt: 2,
    });
    expect(result).toEqual([{ x: -1, y: 2, z: 7 }]);
  });

  it("supports rk4 integration", () => {
    const result = advectParticles3({
      particles: [{ x: 0, y: 0, z: 0 }],
      field,
      time: 0,
      dt: 0.5,
      method: "rk4",
    });
    expect(result).toEqual([{ x: -0.5, y: 0, z: 1 }]);
  });
});

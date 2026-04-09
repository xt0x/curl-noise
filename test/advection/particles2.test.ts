import { describe, expect, it } from "vitest";
import { advectParticles2 } from "../../src/advection/particles2";

const field = () => ({ x: 1, y: -2 });

describe("advectParticles2", () => {
  it("advects particles with rk2 by default", () => {
    const result = advectParticles2({
      particles: [{ x: 0, y: 0 }, { x: 1, y: 1 }],
      field,
      time: 0,
      dt: 1,
    });
    expect(result).toEqual([{ x: 1, y: -2 }, { x: 2, y: -1 }]);
  });

  it("supports rk4 integration", () => {
    const result = advectParticles2({
      particles: [{ x: -1, y: 2 }],
      field,
      time: 0,
      dt: 0.5,
      method: "rk4",
    });
    expect(result).toEqual([{ x: -0.5, y: 1 }]);
  });
});

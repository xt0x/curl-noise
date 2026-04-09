import { describe, expect, it } from "vitest";
import { rk4Step2, rk4Step3 } from "../../src/advection/rk4";

const field2 = () => ({ x: 3, y: 1 });
const field3 = () => ({ x: 0.25, y: -0.5, z: 1 });

describe("rk4", () => {
  it("advects 2D points with constant velocity", () => {
    const p = { x: -1, y: 2 };
    const result = rk4Step2(field2, p, 0, 2);
    expect(result).toEqual({ x: 5, y: 4 });
  });

  it("advects 3D points with constant velocity", () => {
    const p = { x: 0, y: 0, z: 0 };
    const result = rk4Step3(field3, p, 0, 4);
    expect(result).toEqual({ x: 1, y: -2, z: 4 });
  });
});

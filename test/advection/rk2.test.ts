import { describe, expect, it } from "vitest";
import { rk2Step2, rk2Step3 } from "../../src/advection/rk2";

const field2 = () => ({ x: 1, y: -2 });
const field3 = () => ({ x: -1, y: 0.5, z: 2 });

describe("rk2", () => {
  it("advects 2D points with constant velocity", () => {
    const p = { x: 0, y: 1 };
    const result = rk2Step2(field2, p, 0, 0.5);
    expect(result).toEqual({ x: 0.5, y: 0 });
  });

  it("advects 3D points with constant velocity", () => {
    const p = { x: 1, y: -1, z: 0 };
    const result = rk2Step3(field3, p, 0, 2);
    expect(result).toEqual({ x: -1, y: 0, z: 4 });
  });
});

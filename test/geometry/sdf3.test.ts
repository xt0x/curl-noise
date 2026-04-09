import { describe, expect, it } from "vitest";
import { constantSdf3, sdf3 } from "../../src/geometry/sdf3";

describe("sdf3", () => {
  it("wraps a signed distance and gradient function", () => {
    const sdf = sdf3(
      (p) => p.x + p.y + p.z,
      () => ({ x: 1, y: 0, z: 0 }),
    );
    expect(sdf.distance({ x: 1, y: 2, z: 3 })).toBe(6);
    expect(sdf.gradient({ x: 5, y: 0, z: 0 })).toEqual({ x: 1, y: 0, z: 0 });
  });

  it("creates a constant signed distance", () => {
    const sdf = constantSdf3(2, { x: 0, y: 1, z: 0 });
    expect(sdf.distance({ x: 1, y: 2, z: 3 })).toBe(2);
    expect(sdf.gradient({ x: 1, y: 2, z: 3 })).toEqual({ x: 0, y: 1, z: 0 });
  });
});

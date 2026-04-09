import { describe, expect, it } from "vitest";
import { closestPoint3, constantClosestPoint3 } from "../../src/geometry/closest3";

describe("closest3", () => {
  it("wraps a closest point function", () => {
    const closest = closestPoint3((p) => ({ point: p, normal: { x: 1, y: 0, z: 0 } }));
    expect(closest.closestPoint({ x: 1, y: 2, z: 3 })).toEqual({
      point: { x: 1, y: 2, z: 3 },
      normal: { x: 1, y: 0, z: 0 },
    });
  });

  it("creates a constant closest point", () => {
    const closest = constantClosestPoint3({ point: { x: 0, y: 0, z: 0 }, normal: { x: 0, y: 1, z: 0 } });
    expect(closest.closestPoint({ x: 5, y: 2, z: -1 })).toEqual({
      point: { x: 0, y: 0, z: 0 },
      normal: { x: 0, y: 1, z: 0 },
    });
  });
});

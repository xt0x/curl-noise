import { describe, expect, it } from "vitest";
import { closestPoint2, constantClosestPoint2 } from "../../src/geometry/closest2";

describe("closest2", () => {
  it("wraps a closest point function", () => {
    const closest = closestPoint2((p) => ({ point: p, normal: { x: 0, y: 1 } }));
    expect(closest.closestPoint({ x: 2, y: 3 })).toEqual({
      point: { x: 2, y: 3 },
      normal: { x: 0, y: 1 },
    });
  });

  it("creates a constant closest point", () => {
    const closest = constantClosestPoint2({ point: { x: 1, y: -1 }, normal: { x: 1, y: 0 } });
    expect(closest.closestPoint({ x: 5, y: 2 })).toEqual({
      point: { x: 1, y: -1 },
      normal: { x: 1, y: 0 },
    });
  });
});

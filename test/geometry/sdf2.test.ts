import { describe, expect, it } from "vitest";
import { constantSdf2, sdf2 } from "../../src/geometry/sdf2";

describe("sdf2", () => {
  it("wraps a signed distance function", () => {
    const sdf = sdf2((p) => p.x + p.y);
    expect(sdf.distance({ x: 2, y: 3 })).toBe(5);
  });

  it("creates a constant signed distance", () => {
    const sdf = constantSdf2(-1);
    expect(sdf.distance({ x: 2, y: 3 })).toBe(-1);
  });
});

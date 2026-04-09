import { describe, expect, it } from "vitest";
import { circleSdf, box2Sdf, capsule2Sdf } from "../../src/geometry/analytic2";

describe("analytic2", () => {
  it("computes circle signed distance", () => {
    const sdf = circleSdf({ x: 0, y: 0 }, 2);
    expect(sdf.distance({ x: 2, y: 0 })).toBeCloseTo(0, 12);
    expect(sdf.distance({ x: 3, y: 0 })).toBeCloseTo(1, 12);
    expect(sdf.distance({ x: 0, y: 0 })).toBeCloseTo(-2, 12);
  });

  it("computes axis-aligned box signed distance", () => {
    const sdf = box2Sdf({ x: 0, y: 0 }, { x: 1, y: 2 });
    expect(sdf.distance({ x: 1, y: 0 })).toBeCloseTo(0, 12);
    expect(sdf.distance({ x: 2, y: 0 })).toBeCloseTo(1, 12);
    expect(sdf.distance({ x: 0, y: 0 })).toBeCloseTo(-1, 12);
  });

  it("computes capsule signed distance", () => {
    const sdf = capsule2Sdf({ x: 0, y: 0 }, { x: 2, y: 0 }, 1);
    expect(sdf.distance({ x: 1, y: 0 })).toBeCloseTo(-1, 12);
    expect(sdf.distance({ x: 3, y: 0 })).toBeCloseTo(0, 12);
  });
});

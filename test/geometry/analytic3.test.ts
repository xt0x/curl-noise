import { describe, expect, it } from "vitest";
import { box3Sdf, capsule3Sdf, plane3Sdf, sphereSdf } from "../../src/geometry/analytic3";

describe("analytic3", () => {
  it("computes sphere signed distance and gradient", () => {
    const sdf = sphereSdf({ x: 0, y: 0, z: 0 }, 2);
    expect(sdf.distance({ x: 0, y: 0, z: 2 })).toBeCloseTo(0, 12);
    expect(sdf.distance({ x: 0, y: 0, z: 3 })).toBeCloseTo(1, 12);
    expect(sdf.distance({ x: 0, y: 0, z: 0 })).toBeCloseTo(-2, 12);
    expect(sdf.gradient({ x: 0, y: 0, z: 3 })).toEqual({ x: 0, y: 0, z: 1 });
  });

  it("computes plane signed distance and gradient", () => {
    const sdf = plane3Sdf({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 });
    expect(sdf.distance({ x: 0, y: 0, z: 2 })).toBeCloseTo(2, 12);
    expect(sdf.gradient({ x: 5, y: 2, z: -1 })).toEqual({ x: 0, y: 0, z: 1 });
  });

  it("computes axis-aligned box signed distance and gradient", () => {
    const sdf = box3Sdf({ x: 0, y: 0, z: 0 }, { x: 1, y: 2, z: 3 });
    expect(sdf.distance({ x: 1, y: 0, z: 0 })).toBeCloseTo(0, 12);
    expect(sdf.distance({ x: 2, y: 0, z: 0 })).toBeCloseTo(1, 12);
    expect(sdf.distance({ x: 0, y: 0, z: 0 })).toBeCloseTo(-1, 12);
    expect(sdf.gradient({ x: 2, y: 0, z: 0 })).toEqual({ x: 1, y: 0, z: 0 });
  });

  it("computes capsule signed distance and gradient", () => {
    const sdf = capsule3Sdf({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 2 }, 1);
    expect(sdf.distance({ x: 0, y: 0, z: 1 })).toBeCloseTo(-1, 12);
    expect(sdf.distance({ x: 0, y: 0, z: 3 })).toBeCloseTo(0, 12);
    expect(sdf.gradient({ x: 0, y: 0, z: 3 })).toEqual({ x: 0, y: 0, z: 1 });
  });
});

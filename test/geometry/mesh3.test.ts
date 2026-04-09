import { describe, expect, it } from "vitest";
import type { ClosestPointProvider3, SharpFeatureDistance3, SignedDistance3, Vec3 } from "../../src/core/types";
import { mesh3Closest, mesh3Sdf, mesh3Sharp, type Mesh3Backend } from "../../src/geometry/mesh3";

describe("mesh3", () => {
  const backend: Mesh3Backend = {
    distance: (p) => p.x + p.y + p.z,
    gradient: () => ({ x: 1, y: 0, z: 0 }),
    closestPoint: (p) => ({ point: { x: p.x, y: 0, z: 0 }, normal: { x: 0, y: 1, z: 0 } }),
    distanceToSharpFeature: () => 2,
  };

  it("adapts signed distance queries", () => {
    const sdf: SignedDistance3 = mesh3Sdf(backend);
    expect(sdf.distance({ x: 1, y: 2, z: 3 })).toBe(6);
    expect(sdf.gradient({ x: 4, y: 5, z: 6 })).toEqual({ x: 1, y: 0, z: 0 });
  });

  it("adapts closest point queries", () => {
    const closest: ClosestPointProvider3 = mesh3Closest(backend);
    expect(closest.closestPoint({ x: 2, y: 3, z: 4 })).toEqual({
      point: { x: 2, y: 0, z: 0 },
      normal: { x: 0, y: 1, z: 0 },
    });
  });

  it("adapts sharp feature distance queries", () => {
    const sharp: SharpFeatureDistance3 = mesh3Sharp(backend);
    expect(sharp.distanceToSharpFeature({ x: 0, y: 0, z: 0 })).toBe(2);
  });
});

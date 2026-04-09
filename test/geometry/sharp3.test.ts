import { describe, expect, it } from "vitest";
import { constantSharpDistance3, sharpDistance3 } from "../../src/geometry/sharp3";

describe("sharp3", () => {
  it("wraps a sharp distance function", () => {
    const sharp = sharpDistance3((p) => p.x + p.y + p.z);
    expect(sharp.distanceToSharpFeature({ x: 1, y: 2, z: 3 })).toBe(6);
  });

  it("creates a constant sharp distance", () => {
    const sharp = constantSharpDistance3(2.5);
    expect(sharp.distanceToSharpFeature({ x: 10, y: -2, z: 1 })).toBe(2.5);
  });
});
